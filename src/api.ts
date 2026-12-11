import { DAY_KEYS, DOMAIN } from "./const";
import type { Alarm, DayKey, HomeAssistant } from "./types";

interface RawAlarm {
  slot: number;
  enabled: boolean;
  time: string;
  days: string;
  snooze: boolean;
}

interface ServiceResponse<T> {
  response: T;
}

const parseDays = (days: string | null | undefined): DayKey[] => {
  if (!days) return [];
  const set = new Set(days.split(",").map((d) => d.trim()));
  return DAY_KEYS.filter((d) => set.has(d));
};

/** Read the alarms the integration has cached for the clock. */
const GET_ALARMS_TIMEOUT_MS = 30_000;

export const getAlarms = async (hass: HomeAssistant, deviceId: string): Promise<Alarm[]> => {
  let timer: number | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(
      () => reject(new Error("Home Assistant did not return the alarms in time.")),
      GET_ALARMS_TIMEOUT_MS,
    );
  });
  const request = hass.connection.sendMessagePromise<ServiceResponse<{ alarms?: RawAlarm[] }>>({
    type: "call_service",
    domain: DOMAIN,
    service: "get_alarms",
    service_data: { device_id: deviceId },
    return_response: true,
  });
  const result = await Promise.race([request, timeout]).finally(() => window.clearTimeout(timer));
  return (result.response?.alarms ?? [])
    .map((a) => ({
      slot: Number(a.slot),
      enabled: Boolean(a.enabled),
      time: String(a.time ?? ""),
      days: parseDays(a.days),
      snooze: Boolean(a.snooze),
    }))
    .sort((a, b) => a.slot - b.slot);
};

export const setAlarm = (
  hass: HomeAssistant,
  deviceId: string,
  slot: number,
  data: { time?: string; days?: DayKey[]; enabled?: boolean; snooze?: boolean },
): Promise<unknown> => {
  const serviceData: Record<string, unknown> = { device_id: deviceId, slot };
  if (data.time !== undefined) serviceData.time = data.time;
  if (data.days !== undefined) serviceData.days = DAY_KEYS.filter((d) => data.days!.includes(d)).join(",");
  if (data.enabled !== undefined) serviceData.enabled = data.enabled;
  if (data.snooze !== undefined) serviceData.snooze = data.snooze;
  return hass.callService(DOMAIN, "set_alarm", serviceData);
};

export const deleteAlarm = (hass: HomeAssistant, deviceId: string, slot: number): Promise<unknown> =>
  hass.callService(DOMAIN, "delete_alarm", { device_id: deviceId, slot });

/** Connect to the clock so the integration re-reads its configuration and alarms. */
export const refreshClock = (hass: HomeAssistant, deviceId: string): Promise<unknown> =>
  hass.callService(DOMAIN, "refresh", { device_id: deviceId });

export const errorMessage = (err: unknown): string => {
  if (err instanceof Error) return err.message;
  if (err && typeof err === "object") {
    const e = err as { message?: string; error?: { message?: string }; code?: string };
    return e.message ?? e.error?.message ?? e.code ?? JSON.stringify(err);
  }
  return String(err);
};
