import { LitElement, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { DOMAIN, EDITOR_TYPE, localize, type StringKey } from "./const";
import type { HomeAssistant, QingpingAlarmClockCardConfig } from "./types";

const SCHEMA = [
  { name: "device_id", required: true, selector: { device: { integration: DOMAIN } } },
  { name: "title", selector: { text: {} } },
];

const LABELS: Record<string, StringKey> = { device_id: "device", title: "title" };

@customElement(EDITOR_TYPE)
export class QingpingAlarmClockCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: QingpingAlarmClockCardConfig;

  public setConfig(config: QingpingAlarmClockCardConfig): void {
    this._config = config;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${SCHEMA}
        .computeLabel=${(s: { name: string }) =>
          localize(this.hass?.locale?.language ?? this.hass?.language, LABELS[s.name] ?? "title")}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _valueChanged(ev: CustomEvent<{ value: QingpingAlarmClockCardConfig }>): void {
    const config = { ...ev.detail.value };
    if (!config.title) delete config.title;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
