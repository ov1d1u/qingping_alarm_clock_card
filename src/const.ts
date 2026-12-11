import type { DayKey } from "./types";

export const DOMAIN = "qingping_alarm_clock";
export const CARD_TYPE = "qingping-alarm-clock-card";
export const EDITOR_TYPE = "qingping-alarm-clock-card-editor";

/** The clock has 19 alarm slots, numbered 0-18. */
export const ALARM_SLOTS_COUNT = 19;

export const DAY_KEYS: DayKey[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
export const WEEKDAYS: DayKey[] = ["mon", "tue", "wed", "thu", "fri"];
export const WEEKEND: DayKey[] = ["sat", "sun"];

const EN = {
  default_title: "Alarm clock",
  refresh: "Refresh from clock",
  add_alarm: "Add alarm",
  edit_alarm: "Edit alarm",
  new_alarm: "New alarm",
  no_alarms: "No alarms set",
  no_device: "Select a Qingping alarm clock in the card settings.",
  all_slots_used: "All alarm slots are in use.",
  delete: "Delete",
  delete_alarm: "Delete alarm",
  cancel: "Cancel",
  save: "Save",
  apply: "Done",
  unsaved_changes: "Unsaved changes",
  status_new: "New",
  status_changed: "Changed",
  status_deleted: "Will be deleted",
  restore: "Restore",
  alarms_enabled: "Enable alarms",
  alarms_off_hint: "The clock won't ring for any alarm",
  unavailable: "Unavailable",
  enabled: "Enabled",
  snooze: "Snooze",
  time: "Time",
  days: "Repeat on",
  every_day: "Every day",
  weekdays: "Weekdays",
  weekends: "Weekends",
  once: "Once",
  days_required: "Select at least one day.",
  loading: "Loading alarms…",
  device: "Device",
  title: "Title (optional)",
};

export type StringKey = keyof typeof EN;

const RO: Record<StringKey, string> = {
  default_title: "Ceas deșteptător",
  refresh: "Reîmprospătează de pe ceas",
  add_alarm: "Adaugă alarmă",
  edit_alarm: "Editează alarma",
  new_alarm: "Alarmă nouă",
  no_alarms: "Nicio alarmă setată",
  no_device: "Selectează un ceas Qingping în setările cardului.",
  all_slots_used: "Toate sloturile de alarmă sunt ocupate.",
  delete: "Șterge",
  delete_alarm: "Șterge alarma",
  cancel: "Anulează",
  save: "Salvează",
  apply: "Gata",
  unsaved_changes: "Modificări nesalvate",
  status_new: "Nouă",
  status_changed: "Modificată",
  status_deleted: "Va fi ștearsă",
  restore: "Restaurează",
  alarms_enabled: "Activează alarmele",
  alarms_off_hint: "Ceasul nu va suna pentru nicio alarmă",
  unavailable: "Indisponibil",
  enabled: "Activată",
  snooze: "Amânare",
  time: "Ora",
  days: "Se repetă",
  every_day: "Zilnic",
  weekdays: "În zilele lucrătoare",
  weekends: "În weekend",
  once: "O singură dată",
  days_required: "Selectează cel puțin o zi.",
  loading: "Se încarcă alarmele…",
  device: "Dispozitiv",
  title: "Titlu (opțional)",
};

const TRANSLATIONS: Record<string, Record<StringKey, string>> = { en: EN, ro: RO };

export const localize = (
  language: string | undefined,
  key: StringKey,
  vars: Record<string, string> = {},
): string => {
  const lang = (language ?? "en").split("-")[0];
  const table = TRANSLATIONS[lang] ?? EN;
  return (table[key] ?? EN[key]).replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? "");
};
