export interface HassEntityState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface HassEntityRegistryEntry {
  entity_id: string;
  device_id?: string | null;
  platform?: string;
}

export interface HassDevice {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
}

export interface HassLocale {
  language: string;
  time_format?: "language" | "system" | "12" | "24";
}

export interface HomeAssistant {
  states: Record<string, HassEntityState>;
  entities?: Record<string, HassEntityRegistryEntry>;
  devices?: Record<string, HassDevice>;
  locale: HassLocale;
  language: string;
  connection: {
    sendMessagePromise<T>(msg: Record<string, unknown>): Promise<T>;
  };
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
  ): Promise<unknown>;
}

export interface QingpingAlarmClockCardConfig {
  type: string;
  device_id: string;
  title?: string;
}

export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export interface Alarm {
  slot: number;
  enabled: boolean;
  /** "HH:MM:SS" */
  time: string;
  days: DayKey[];
  snooze: boolean;
}

/** Values edited in the alarm form. */
export interface AlarmFormData {
  time: string;
  days: DayKey[];
  enabled: boolean;
  snooze: boolean;
}
