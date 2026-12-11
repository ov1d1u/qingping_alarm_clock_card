import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { mdiAlarm, mdiAlarmCheck, mdiAlarmOff, mdiClose, mdiDelete, mdiPlus, mdiRefresh, mdiUndo } from "@mdi/js";

import { deleteAlarm, errorMessage, getAlarms, refreshClock, setAlarm } from "./api";
import {
  ALARM_SLOTS_COUNT,
  CARD_TYPE,
  DAY_KEYS,
  DOMAIN,
  EDITOR_TYPE,
  WEEKDAYS,
  WEEKEND,
  localize,
  type StringKey,
} from "./const";
import type {
  Alarm,
  AlarmFormData,
  DayKey,
  HassEntityState,
  HomeAssistant,
  QingpingAlarmClockCardConfig,
} from "./types";
import "./editor";

const VERSION = "1.0.0";

interface CardHelpers {
  createCardElement(config: Record<string, unknown>): Promise<HTMLElement>;
}

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<CardHelpers>;
    customCards?: Array<Record<string, unknown>>;
  }
}

/** Editing state: `slot` is the slot being edited, or a free slot for a new alarm. */
interface EditState {
  slot: number;
  isNew: boolean;
  /** The clock supports one-time alarms (no days), but the service can't clear days, so only alarms that are already one-time may stay that way. */
  allowNoDays: boolean;
  data: AlarmFormData;
  showValidation: boolean;
}

/** ha-form is lazy-loaded by the frontend; loading an entities card editor registers it. */
let formLoad: Promise<void> | undefined;
const ensureHaForm = (): Promise<void> => {
  if (customElements.get("ha-form")) return Promise.resolve();
  formLoad ??= (async () => {
    try {
      const helpers = await window.loadCardHelpers?.();
      const card = await helpers?.createCardElement({ type: "entities", entities: [] });
      const ctor = card?.constructor as { getConfigElement?: () => Promise<unknown> } | undefined;
      await ctor?.getConfigElement?.();
    } catch {
      // Best effort: the form still renders once the frontend loads ha-form elsewhere.
    }
  })();
  return formLoad;
};

/** Find the integration's "Alarms Enabled" switch, whose attributes change on every alarm update. */
const findAlarmsSwitch = (hass: HomeAssistant, deviceId: string): string | undefined => {
  const candidates = Object.values(hass.entities ?? {}).filter(
    (e) => e.device_id === deviceId && e.entity_id.startsWith("switch.") && (!e.platform || e.platform === DOMAIN),
  );
  const byIcon = candidates.find((e) => hass.states[e.entity_id]?.attributes.icon === "mdi:alarm-check");
  return (byIcon ?? candidates.find((e) => e.entity_id.includes("alarm")))?.entity_id;
};

/** "7:5" / "07:05" / "07:05:00" -> "07:05:00", the format the integration reports. */
const normalizeTime = (time: string): string => {
  const [h = "0", m = "0", sec = "0"] = time.split(":");
  return [h, m, sec].map((p) => p.padStart(2, "0")).join(":");
};

const sameAlarm = (a: Alarm, b: Alarm): boolean =>
  a.slot === b.slot &&
  a.enabled === b.enabled &&
  a.snooze === b.snooze &&
  normalizeTime(a.time) === normalizeTime(b.time) &&
  a.days.length === b.days.length &&
  a.days.every((d) => b.days.includes(d));

const sameAlarms = (a: Alarm[], b: Alarm[]): boolean => {
  if (a.length !== b.length) return false;
  const bySlot = new Map(b.map((x) => [x.slot, x]));
  return a.every((x) => {
    const y = bySlot.get(x.slot);
    return y !== undefined && sameAlarm(x, y);
  });
};

const cloneAlarms = (alarms: Alarm[]): Alarm[] => alarms.map((a) => ({ ...a, days: [...a.days] }));

@customElement(CARD_TYPE)
export class QingpingAlarmClockCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: QingpingAlarmClockCardConfig;
  /** Alarms as the integration last reported them. */
  @state() private _original?: Alarm[];
  /** Alarms as edited in the card; written to the clock only when Save is pressed. */
  @state() private _draft?: Alarm[];
  @state() private _busy = false;
  @state() private _error?: string;
  @state() private _edit?: EditState;
  /** Unsaved value of the clock-wide "alarms enabled" switch; undefined when unchanged. */
  @state() private _masterDraft?: boolean;

  private _switchEntityId?: string;
  private _lastSwitchAttributes?: HassEntityState["attributes"];
  private _fetchTimer?: number;
  private _fetchGeneration = 0;
  /** A fetch is in flight. */
  private _loading = false;
  /** A debounced fetch was cancelled by the card leaving the page and must run when it returns. */
  private _fetchOnConnect = false;

  public static getConfigElement(): HTMLElement {
    return document.createElement(EDITOR_TYPE);
  }

  public static getStubConfig(hass: HomeAssistant): Partial<QingpingAlarmClockCardConfig> {
    const entry = Object.values(hass.entities ?? {}).find((e) => e.platform === DOMAIN && e.device_id);
    return { device_id: entry?.device_id ?? "" };
  }

  public setConfig(config: QingpingAlarmClockCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    const deviceChanged = this._config?.device_id !== config.device_id;
    this._config = config;
    if (deviceChanged) {
      this._original = undefined;
      this._draft = undefined;
      this._error = undefined;
      this._edit = undefined;
      this._switchEntityId = undefined;
      this._lastSwitchAttributes = undefined;
      this._masterDraft = undefined;
    }
  }

  public getCardSize(): number {
    return 2 + (this._draft?.length ?? 1);
  }

  public getGridOptions(): Record<string, unknown> {
    return { columns: 12, min_columns: 6 };
  }

  public connectedCallback(): void {
    super.connectedCallback();
    // Dashboards detach and re-attach cards while laying them out; pick up any fetch that was cut short.
    if (this._fetchOnConnect || (this._draft === undefined && !this._loading)) {
      this._fetchOnConnect = false;
      if (this.hass && this._config?.device_id) this._scheduleFetch(0);
    }
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._fetchTimer !== undefined) {
      window.clearTimeout(this._fetchTimer);
      this._fetchTimer = undefined;
      this._fetchOnConnect = true;
    }
  }

  protected willUpdate(changed: PropertyValues): void {
    if (!changed.has("hass") || !this.hass || !this._config?.device_id) return;

    this._switchEntityId ??= findAlarmsSwitch(this.hass, this._config.device_id);
    const attributes = this._switchEntityId ? this.hass.states[this._switchEntityId]?.attributes : undefined;

    // The switch reached the unsaved value (after Save, or a change made elsewhere): nothing left to save.
    if (this._masterDraft !== undefined && this._masterDraft === this._masterOn) this._masterDraft = undefined;

    if (this._draft === undefined) {
      // First load (or a retry after an earlier attempt never finished).
      this._lastSwitchAttributes = attributes;
      if (!this._loading && this._fetchTimer === undefined) void this._fetchAlarms(false);
    } else if (attributes && attributes !== this._lastSwitchAttributes) {
      // The integration re-read the alarms (a refresh, a save, or a reconnect).
      this._lastSwitchAttributes = attributes;
      if (!this._busy) this._scheduleFetch(300);
    }
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (!changed.has("_edit") || !this._edit) return;
    const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog.alarm-dialog");
    if (dialog && !dialog.open) {
      // showModal puts the popup in the top layer, above the dashboard and any card clipping.
      dialog.showModal();
    }
  }

  private _closeEdit(): void {
    this._edit = undefined;
  }

  /** Close on a click on the backdrop, but not when a press inside the popup ends outside it. */
  private _pressStartedOnBackdrop = false;

  private _dialogPointerDown(ev: PointerEvent): void {
    this._pressStartedOnBackdrop = ev.target === ev.currentTarget;
  }

  private _dialogClick(ev: MouseEvent): void {
    if (ev.target === ev.currentTarget && this._pressStartedOnBackdrop) this._closeEdit();
    this._pressStartedOnBackdrop = false;
  }

  private _toggleDay(day: DayKey): void {
    const edit = this._edit;
    if (!edit) return;
    const current = new Set(edit.data.days ?? []);
    if (current.has(day)) current.delete(day);
    else current.add(day);
    this._edit = { ...edit, data: { ...edit.data, days: DAY_KEYS.filter((d) => current.has(d)) } };
  }

  private _setFlag(name: "enabled" | "snooze", ev: Event): void {
    const edit = this._edit;
    if (!edit) return;
    this._edit = { ...edit, data: { ...edit.data, [name]: (ev.target as HTMLInputElement).checked } };
  }

  private _t(key: StringKey, vars?: Record<string, string>): string {
    return localize(this.hass?.locale?.language ?? this.hass?.language, key, vars);
  }

  private get _alarmsDirty(): boolean {
    return !sameAlarms(this._original ?? [], this._draft ?? []);
  }

  /** State of the clock-wide alarms switch, or undefined when it is missing, unavailable or unknown. */
  private get _masterOn(): boolean | undefined {
    const state = this._switchEntityId ? this.hass?.states[this._switchEntityId]?.state : undefined;
    return state === "on" ? true : state === "off" ? false : undefined;
  }

  private get _masterDirty(): boolean {
    return this._masterDraft !== undefined && this._masterDraft !== this._masterOn;
  }

  private get _dirty(): boolean {
    return this._alarmsDirty || this._masterDirty;
  }

  private _scheduleFetch(delay: number): void {
    window.clearTimeout(this._fetchTimer);
    this._fetchTimer = window.setTimeout(() => {
      this._fetchTimer = undefined;
      void this._fetchAlarms(false);
    }, delay);
  }

  /**
   * Reload the alarms from the integration. Unsaved edits are kept unless `resetDraft` is set;
   * with no unsaved edits the draft simply follows the clock.
   */
  private async _fetchAlarms(resetDraft: boolean): Promise<void> {
    if (!this.hass || !this._config?.device_id) return;
    const generation = ++this._fetchGeneration;
    this._loading = true;
    try {
      const alarms = await getAlarms(this.hass, this._config.device_id);
      if (generation !== this._fetchGeneration) return;
      const keepDraft = !resetDraft && this._draft !== undefined && this._alarmsDirty;
      this._original = alarms;
      if (!keepDraft) this._draft = cloneAlarms(alarms);
      this._error = undefined;
    } catch (err) {
      if (generation !== this._fetchGeneration) return;
      this._original ??= [];
      this._draft ??= [];
      this._error = errorMessage(err);
    } finally {
      if (generation === this._fetchGeneration) this._loading = false;
    }
  }

  /** Re-read everything from the clock, dropping unsaved edits. */
  private async _refresh(): Promise<void> {
    if (!this.hass || !this._config?.device_id || this._busy) return;
    this._busy = true;
    this._error = undefined;
    this._edit = undefined;
    this._masterDraft = undefined;
    let actionError: string | undefined;
    try {
      await refreshClock(this.hass, this._config.device_id);
    } catch (err) {
      actionError = errorMessage(err) || "Unknown error";
    }
    await this._fetchAlarms(true);
    if (actionError) this._error = actionError;
    this._busy = false;
  }

  /** Write the differences between the draft and the clock, one slot at a time. */
  private async _save(): Promise<void> {
    if (!this.hass || !this._config?.device_id || this._busy || !this._dirty) return;
    const hass = this.hass;
    const deviceId = this._config.device_id;
    const original = new Map((this._original ?? []).map((a) => [a.slot, a]));
    const draft = new Map((this._draft ?? []).map((a) => [a.slot, a]));

    this._busy = true;
    this._error = undefined;
    let saveError: string | undefined;
    try {
      for (const slot of original.keys()) {
        if (!draft.has(slot)) await deleteAlarm(hass, deviceId, slot);
      }
      for (const [slot, alarm] of draft) {
        const before = original.get(slot);
        if (before && sameAlarm(before, alarm)) continue;
        await setAlarm(hass, deviceId, slot, {
          time: alarm.time,
          // An empty list can only come from a one-time alarm already on the clock; omitting it keeps it that way.
          days: alarm.days.length ? alarm.days : undefined,
          enabled: alarm.enabled,
          snooze: alarm.snooze,
        });
      }
      if (this._masterDirty && this._switchEntityId) {
        // The draft is cleared in willUpdate once the switch reports the new state.
        await hass.callService("switch", this._masterDraft ? "turn_on" : "turn_off", {
          entity_id: this._switchEntityId,
        });
      }
    } catch (err) {
      saveError = errorMessage(err) || "Unknown error";
    }
    // On success the draft follows the clock; on failure the edits not yet written stay unsaved.
    await this._fetchAlarms(saveError === undefined);
    if (saveError) this._error = saveError;
    this._busy = false;
  }

  private _updateDraft(slot: number, alarm: Alarm | undefined): void {
    const others = (this._draft ?? []).filter((a) => a.slot !== slot);
    this._draft = (alarm ? [...others, alarm] : others).sort((a, b) => a.slot - b.slot);
  }

  private _toggle(alarm: Alarm, ev: Event): void {
    const enabled = (ev.target as HTMLInputElement).checked;
    this._updateDraft(alarm.slot, { ...alarm, enabled });
  }

  private _remove(slot: number): void {
    this._updateDraft(slot, undefined);
    if (this._edit?.slot === slot) this._closeEdit();
  }

  /** Lowest empty slot; slots of pending deletions are used last so those alarms can still be restored. */
  private _freeSlot(): number | undefined {
    const used = new Set((this._draft ?? []).map((a) => a.slot));
    const deleted = new Set(this._deletedAlarms().map((a) => a.slot));
    const free = [...Array(ALARM_SLOTS_COUNT).keys()].filter((slot) => !used.has(slot));
    return free.find((slot) => !deleted.has(slot)) ?? free[0];
  }

  /** Alarms on the clock that are removed in the draft and will be deleted on Save. */
  private _deletedAlarms(): Alarm[] {
    const kept = new Set((this._draft ?? []).map((a) => a.slot));
    return (this._original ?? []).filter((a) => !kept.has(a.slot));
  }

  private _status(alarm: Alarm): "new" | "changed" | undefined {
    const before = this._original?.find((a) => a.slot === alarm.slot);
    if (!before) return "new";
    return sameAlarm(before, alarm) ? undefined : "changed";
  }

  private _restore(alarm: Alarm): void {
    if (this._draft?.some((a) => a.slot === alarm.slot)) return;
    this._updateDraft(alarm.slot, { ...alarm, days: [...alarm.days] });
  }

  private _openNew(): void {
    const slot = this._freeSlot();
    if (slot === undefined || this._busy) return;
    void ensureHaForm();
    this._edit = {
      slot,
      isNew: true,
      allowNoDays: false,
      showValidation: false,
      data: { time: "07:00:00", days: [...WEEKDAYS], enabled: true, snooze: false },
    };
  }

  private _openEdit(alarm: Alarm): void {
    if (this._busy) return;
    void ensureHaForm();
    this._edit = {
      slot: alarm.slot,
      isNew: false,
      allowNoDays: alarm.days.length === 0,
      showValidation: false,
      data: { time: alarm.time, days: [...alarm.days], enabled: alarm.enabled, snooze: alarm.snooze },
    };
  }

  private _formChanged(ev: CustomEvent<{ value: AlarmFormData }>): void {
    if (!this._edit) return;
    this._edit = { ...this._edit, data: { ...this._edit.data, ...ev.detail.value } };
  }

  /** Apply the form to the draft; nothing is sent to the clock until Save. */
  private _applyEdit(): void {
    const edit = this._edit;
    if (!edit) return;
    const days = DAY_KEYS.filter((d) => edit.data.days?.includes(d));
    if (!edit.data.time || (!days.length && !edit.allowNoDays)) {
      this._edit = { ...edit, showValidation: true };
      return;
    }
    this._updateDraft(edit.slot, {
      slot: edit.slot,
      time: normalizeTime(edit.data.time),
      days,
      enabled: Boolean(edit.data.enabled),
      snooze: Boolean(edit.data.snooze),
    });
    this._edit = undefined;
  }

  private _formatTime(time: string): string {
    const [h, m] = time.split(":").map((p) => Number(p));
    if (Number.isNaN(h) || Number.isNaN(m)) return time;
    const locale = this.hass?.locale;
    const hour12 = locale?.time_format === "12" ? true : locale?.time_format === "24" ? false : undefined;
    const language = locale?.time_format === "system" ? undefined : locale?.language;
    try {
      return new Intl.DateTimeFormat(language, { hour: "numeric", minute: "2-digit", hour12 }).format(
        new Date(2024, 0, 1, h, m),
      );
    } catch {
      return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    }
  }

  /** Localised weekday name; 2024-01-01 is a Monday. */
  private _dayName(day: DayKey, style: "short" | "long"): string {
    const date = new Date(2024, 0, 1 + DAY_KEYS.indexOf(day));
    try {
      return new Intl.DateTimeFormat(this.hass?.locale?.language, { weekday: style }).format(date);
    } catch {
      return day;
    }
  }

  private _formatDays(days: DayKey[]): string {
    if (days.length === 0) return this._t("once");
    const set = new Set(days);
    const is = (list: DayKey[]) => set.size === list.length && list.every((d) => set.has(d));
    if (is(DAY_KEYS)) return this._t("every_day");
    if (is(WEEKDAYS)) return this._t("weekdays");
    if (is(WEEKEND)) return this._t("weekends");
    return DAY_KEYS.filter((d) => set.has(d))
      .map((d) => this._dayName(d, "short"))
      .join(", ");
  }

  private _deviceName(): string | undefined {
    const device = this._config?.device_id ? this.hass?.devices?.[this._config.device_id] : undefined;
    return device?.name_by_user || device?.name || undefined;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this._config || !this.hass) return nothing;
    const title = this._config.title || this._deviceName() || this._t("default_title");
    const noDevice = !this._config.device_id;
    const full = this._freeSlot() === undefined;

    return html`
      <ha-card>
        <div class="card-header">
          <div class="name">${title}</div>
          ${this._busy ? html`<div class="spinner">${this._renderSpinner()}</div>` : nothing}
          <ha-icon-button
            .path=${mdiPlus}
            .label=${full ? this._t("all_slots_used") : this._t("add_alarm")}
            title=${full ? this._t("all_slots_used") : this._t("add_alarm")}
            ?disabled=${this._busy || noDevice || full || this._draft === undefined || this._edit !== undefined}
            @click=${this._openNew}
          ></ha-icon-button>
          <ha-icon-button
            .path=${mdiRefresh}
            .label=${this._t("refresh")}
            title=${this._t("refresh")}
            ?disabled=${this._busy || noDevice}
            @click=${this._refresh}
          ></ha-icon-button>
        </div>
        ${this._renderBody()}
      </ha-card>
      ${this._edit ? this._renderDialog(this._edit) : nothing}
    `;
  }

  private _renderSpinner(): TemplateResult {
    return customElements.get("ha-spinner")
      ? html`<ha-spinner size="small"></ha-spinner>`
      : html`<ha-circular-progress indeterminate size="small"></ha-circular-progress>`;
  }

  private _renderBody(): TemplateResult {
    if (!this._config!.device_id) {
      return html`<div class="card-content"><ha-alert alert-type="info">${this._t("no_device")}</ha-alert></div>`;
    }

    const error = this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : nothing;

    if (this._draft === undefined) {
      return html`<div class="card-content placeholder">${this._renderSpinner()}<span>${this._t("loading")}</span></div>`;
    }

    const dirty = this._dirty;
    // Same divider as HA's entities-card divider row, setting the clock-wide toggle apart from the alarms.
    const masterRow = this._switchEntityId
      ? html`${this._renderMaster()}<div class="divider" role="separator"></div>`
      : nothing;
    const rows = [
      ...this._draft.map((alarm) => ({ alarm, deleted: false })),
      ...this._deletedAlarms().map((alarm) => ({ alarm, deleted: true })),
    ].sort((a, b) => a.alarm.slot - b.alarm.slot || Number(a.deleted) - Number(b.deleted));

    return html`
      <div class="card-content">
        ${error}
        ${masterRow}
        ${rows.length === 0
          ? html`<div class="empty">${this._t("no_alarms")}</div>`
          : rows.map((r) => (r.deleted ? this._renderDeletedAlarm(r.alarm) : this._renderAlarm(r.alarm)))}
      </div>
      <div class="card-actions">
        ${dirty ? html`<span class="unsaved">${this._t("unsaved_changes")}</span>` : nothing}
        <ha-button ?disabled=${this._busy || !dirty} @click=${this._save}>${this._t("save")}</ha-button>
      </div>
    `;
  }

  private _renderMaster(): TemplateResult {
    const actual = this._masterOn;
    const value = this._masterDraft ?? actual;
    const unavailable = actual === undefined;

    let secondary: TemplateResult | typeof nothing = nothing;
    if (unavailable) {
      secondary = html`${this._t("unavailable")}`;
    } else {
      const parts = [
        this._masterDirty ? this._t("status_changed") : "",
        value ? "" : this._t("alarms_off_hint"),
      ].filter(Boolean);
      if (parts.length) secondary = html`<span class="status">${parts.join(" · ")}</span>`;
    }

    return html`
      <div class="row">
        <div class=${value ? "badge on" : "badge"}>
          <ha-svg-icon .path=${value ? mdiAlarmCheck : mdiAlarmOff}></ha-svg-icon>
        </div>
        <div class="info">
          <div class="primary">${this._t("alarms_enabled")}</div>
          ${secondary === nothing ? nothing : html`<div class="secondary">${secondary}</div>`}
        </div>
        <ha-switch
          .checked=${Boolean(value)}
          ?disabled=${this._busy || unavailable}
          @change=${(ev: Event) => (this._masterDraft = (ev.target as HTMLInputElement).checked)}
        ></ha-switch>
      </div>
    `;
  }

  private _renderDeletedAlarm(alarm: Alarm): TemplateResult {
    const slotTaken = this._draft?.some((a) => a.slot === alarm.slot) ?? false;
    return html`
      <div class="row deleted">
        <div class="badge"><ha-svg-icon .path=${mdiAlarmOff}></ha-svg-icon></div>
        <div class="info">
          <div class="primary">${this._formatTime(alarm.time)}</div>
          <div class="secondary"><span class="status">${this._t("status_deleted")}</span></div>
        </div>
        <ha-icon-button
          .path=${mdiUndo}
          .label=${this._t("restore")}
          title=${this._t("restore")}
          ?disabled=${this._busy || slotTaken}
          @click=${() => this._restore(alarm)}
        ></ha-icon-button>
      </div>
    `;
  }

  private _renderAlarm(alarm: Alarm): TemplateResult {
    const secondary = [this._formatDays(alarm.days), alarm.snooze ? this._t("snooze") : ""]
      .filter(Boolean)
      .join(" · ");
    const status = this._status(alarm);

    return html`
      <div class="row">
        <div class=${alarm.enabled ? "badge on" : "badge"}>
          <ha-svg-icon .path=${alarm.enabled ? mdiAlarm : mdiAlarmOff}></ha-svg-icon>
        </div>
        <div
          class="info clickable"
          role="button"
          tabindex="0"
          title=${this._t("edit_alarm")}
          @click=${() => this._openEdit(alarm)}
          @keydown=${(ev: KeyboardEvent) => {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              this._openEdit(alarm);
            }
          }}
        >
          <div class="primary">${this._formatTime(alarm.time)}</div>
          <div class="secondary">
            ${status
              ? html`<span class="status">${this._t(status === "new" ? "status_new" : "status_changed")}</span> · `
              : nothing}${secondary}
          </div>
        </div>
        <ha-switch
          .checked=${alarm.enabled}
          ?disabled=${this._busy}
          @change=${(ev: Event) => this._toggle(alarm, ev)}
        ></ha-switch>
        <ha-icon-button
          .path=${mdiDelete}
          .label=${this._t("delete_alarm")}
          title=${this._t("delete_alarm")}
          ?disabled=${this._busy}
          @click=${() => this._remove(alarm.slot)}
        ></ha-icon-button>
      </div>
    `;
  }

  private _renderDialog(edit: EditState): TemplateResult {
    const days = edit.data.days ?? [];
    const daysMissing = edit.showValidation && !edit.allowNoDays && !days.length;
    const title = edit.isNew ? this._t("new_alarm") : this._t("edit_alarm");

    return html`
      <dialog
        class="alarm-dialog"
        aria-labelledby="alarm-dialog-title"
        @cancel=${(ev: Event) => {
          ev.preventDefault();
          this._closeEdit();
        }}
        @pointerdown=${this._dialogPointerDown}
        @click=${this._dialogClick}
      >
        <div class="dialog-surface">
          <div class="dialog-header">
            <div class="dialog-title" id="alarm-dialog-title">${title}</div>
            <ha-icon-button
              .path=${mdiClose}
              .label=${this._t("cancel")}
              title=${this._t("cancel")}
              @click=${this._closeEdit}
            ></ha-icon-button>
          </div>

          <div class="dialog-content">
            <ha-form
              class="time-field"
              .hass=${this.hass}
              .data=${{ time: edit.data.time }}
              .schema=${[{ name: "time", required: true, selector: { time: { no_second: true } } }]}
              .computeLabel=${(s: { name: StringKey }) => this._t(s.name)}
              @value-changed=${this._formChanged}
            ></ha-form>

            <div class="field">
              <div class="field-label">
                <span>${this._t("days")}</span>
                <span class="field-hint">${days.length || edit.allowNoDays ? this._formatDays(days) : ""}</span>
              </div>
              <div class="days" role="group" aria-label=${this._t("days")}>
                ${DAY_KEYS.map((d) => {
                  const on = days.includes(d);
                  return html`<button
                    type="button"
                    class=${on ? "day on" : "day"}
                    aria-pressed=${on ? "true" : "false"}
                    title=${this._dayName(d, "long")}
                    @click=${() => this._toggleDay(d)}
                  >
                    ${this._dayName(d, "short")}
                  </button>`;
                })}
              </div>
              ${daysMissing ? html`<div class="field-error">${this._t("days_required")}</div>` : nothing}
            </div>

            <div class="toggles">
              <label class="toggle">
                <span>${this._t("enabled")}</span>
                <ha-switch
                  .checked=${Boolean(edit.data.enabled)}
                  @change=${(ev: Event) => this._setFlag("enabled", ev)}
                ></ha-switch>
              </label>
              <label class="toggle">
                <span>${this._t("snooze")}</span>
                <ha-switch
                  .checked=${Boolean(edit.data.snooze)}
                  @change=${(ev: Event) => this._setFlag("snooze", ev)}
                ></ha-switch>
              </label>
            </div>
          </div>

          <div class="dialog-actions">
            ${edit.isNew
              ? nothing
              : html`<ha-button variant="danger" appearance="plain" @click=${() => this._remove(edit.slot)}>
                  ${this._t("delete")}
                </ha-button>`}
            <span class="spacer"></span>
            <ha-button appearance="plain" @click=${this._closeEdit}>${this._t("cancel")}</ha-button>
            <ha-button @click=${this._applyEdit}>${this._t("apply")}</ha-button>
          </div>
        </div>
      </dialog>
    `;
  }

  /*
   * Header, content and actions use ha-card's own slotted .card-header / .card-content / .card-actions styles.
   * Rows copy the entities card: 40px state badge, 16px gap to the text, 8px between rows, same switch size.
   */
  static styles = css`
    .card-header {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .card-header .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .card-header ha-icon-button {
      --ha-icon-button-size: 40px;
      color: var(--secondary-text-color);
      margin-block: -6px;
    }
    .card-header ha-icon-button:last-child {
      margin-inline-end: -8px;
    }
    .spinner {
      display: flex;
    }
    .card-content {
      display: flex;
      flex-direction: column;
      gap: var(--entities-card-row-gap, var(--card-row-gap, 8px));
    }
    .row {
      display: flex;
      align-items: center;
      min-height: 40px;
    }
    .divider {
      height: 1px;
      background-color: var(--entities-divider-color, var(--divider-color));
    }
    .badge {
      flex: 0 0 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      color: var(--state-icon-color);
    }
    .badge.on {
      color: var(--state-active-color, var(--primary-color));
    }
    .info {
      flex: 1 1 30%;
      min-width: 0;
      padding-inline-start: 16px;
      padding-inline-end: 8px;
    }
    .info,
    .info > * {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .info.clickable {
      cursor: pointer;
    }
    .secondary {
      color: var(--secondary-text-color);
    }
    ha-switch {
      --ha-switch-width: var(--ha-entity-toggle-switch-width, 38px);
      --ha-switch-size: var(--ha-entity-toggle-switch-size, 20px);
      --ha-switch-thumb-size: var(--ha-entity-toggle-switch-thumb-size, 14px);
    }
    .row ha-icon-button {
      --ha-icon-button-size: 40px;
      color: var(--secondary-text-color);
      margin-inline-start: 4px;
      margin-inline-end: -8px;
    }
    .empty,
    .placeholder {
      color: var(--secondary-text-color);
    }
    .placeholder {
      flex-direction: row;
      align-items: center;
      gap: 12px;
    }
    .card-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
    }
    .unsaved {
      flex: 1;
      padding-inline-start: 8px;
      color: var(--warning-color);
    }
    .status {
      color: var(--warning-color);
    }
    .deleted .primary {
      color: var(--disabled-text-color);
      text-decoration: line-through;
    }
    .deleted .badge {
      color: var(--disabled-text-color);
    }
    .spacer {
      flex: 1;
    }

    /* Add / edit popup: a native modal dialog, themed like HA's own dialogs. */
    .alarm-dialog {
      padding: 0;
      border: none;
      border-radius: var(--ha-dialog-border-radius, var(--ha-card-border-radius, 24px));
      background: var(--ha-dialog-surface-background, var(--card-background-color, var(--primary-background-color)));
      color: var(--primary-text-color);
      width: min(380px, calc(100vw - 32px));
      max-height: calc(100vh - 32px);
      box-shadow: var(--ha-card-box-shadow, 0 8px 32px rgba(0, 0, 0, 0.3));
      overflow: visible;
    }
    .alarm-dialog[open] {
      animation: dialog-in 150ms ease-out;
    }
    .alarm-dialog::backdrop {
      background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
    }
    @keyframes dialog-in {
      from {
        opacity: 0;
        transform: scale(0.96);
      }
    }
    .dialog-surface {
      display: flex;
      flex-direction: column;
      max-height: inherit;
    }
    .dialog-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 8px 4px 20px;
    }
    .dialog-title {
      flex: 1;
      font-size: 20px;
      font-weight: var(--ha-font-weight-normal, 400);
    }
    .dialog-header ha-icon-button {
      --ha-icon-button-size: 40px;
      color: var(--secondary-text-color);
    }
    .dialog-content {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 20px 4px;
      overflow-y: auto;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .field-label {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .field-hint {
      color: var(--primary-text-color);
    }
    .field-error {
      font-size: 12px;
      color: var(--error-color);
    }
    .days {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
    }
    .day {
      min-width: 0;
      height: 36px;
      padding: 0 2px;
      border: 1px solid var(--divider-color);
      border-radius: 18px;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      transition: background-color 120ms, color 120ms, border-color 120ms;
    }
    .day:hover {
      border-color: var(--primary-color);
    }
    .day:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .day.on {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .toggles {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 40px;
      padding: 0 12px;
      border-radius: 12px;
      background: var(--secondary-background-color);
      cursor: pointer;
    }
    .dialog-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 16px 16px 16px 12px;
    }
  `;
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: CARD_TYPE,
  name: "Qingping Alarm Clock Card",
  description: "View, add, edit and delete alarms on a Qingping CGD1 alarm clock.",
  preview: false,
  documentationURL: "https://github.com/ov1d1u/qingping_alarm_clock",
});

console.info(`%c QINGPING-ALARM-CLOCK-CARD %c v${VERSION} `, "font-weight: bold", "");

declare global {
  interface HTMLElementTagNameMap {
    "qingping-alarm-clock-card": QingpingAlarmClockCard;
  }
}
