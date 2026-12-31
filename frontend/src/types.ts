export const DOMAIN = "smart_heating_schedule";

/** A block starts at `start` ("HH:MM") and lasts until the next block (or 24:00). */
export interface Block {
  start: string;
  /** Target temperature, or null for heating off. */
  temperature: number | null;
  /** Optional label, e.g. "Risveglio", shown on the timeline and in the sensor. */
  name?: string;
}

/** The day schedule of one or more weekdays ("mon" … "sun") within a season. */
export interface Program {
  id: string;
  name: string;
  days: string[];
  blocks: Block[];
}

/** A date range that repeats every year; `start` and `end` are "MM-DD". */
export interface Season {
  id: string;
  name: string;
  start: string;
  end: string;
  color: string | null;
}

export interface RoomStatus {
  season: string | null;
  program: string | null;
  away: boolean;
  temperature: number | null;
  start: string | null;
  end: string | null;
  next_temperature: number | null;
  /** Name of the current block, if it has one. */
  name: string | null;
  next_name: string | null;
  pending: boolean;
  /** The thermostat was changed by hand and no longer follows the current block. */
  overridden: boolean;
  /** A temperature held until `forced_until`, winning over the schedule. */
  forced: boolean;
  forced_temperature: number | null;
  forced_until: string | null;
  last_error: string | null;
}

export interface Room {
  entity_id: string;
  enabled: boolean;
  /** Programs keyed by season id. */
  programs: Record<string, Program[]>;
  status: RoomStatus;
}

/** A range of days not worked, "YYYY-MM-DD", both included. */
export interface DaysOff {
  start: string;
  end: string;
}

export interface PanelState {
  unit: string;
  away: boolean;
  away_temperature: number;
  /** When Away turns itself off (ISO), or null. */
  away_until: string | null;
  /** Today is a holiday and follows Sunday's program. */
  holiday: boolean;
  /** Days of the vacations read from the calendar, "YYYY-MM-DD". */
  vacations: string[];
  /** Weekday holidays of the coming months, "YYYY-MM-DD". */
  holidays: string[];
  days_off: DaysOff[];
  /** Used when heating is switched on for a few hours. */
  boost_temperature: number;
  /** Id of today's season, or null outside every season. */
  season: string | null;
  seasons: Season[];
  rooms: Room[];
}

// The parts of Home Assistant's frontend objects that the panel uses.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}

export interface HassEntityRegistryDisplayEntry {
  entity_id: string;
  name?: string | null;
  device_id?: string;
  area_id?: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities: Record<string, HassEntityRegistryDisplayEntry>;
  devices: Record<string, { name?: string | null; name_by_user?: string | null; area_id?: string | null }>;
  areas: Record<string, { name: string }>;
  user?: { is_admin: boolean };
  language: string;
  locale: {
    language: string;
    time_format?: "language" | "system" | "12" | "24";
    first_weekday?: string;
  };
  themes: { darkMode?: boolean };
  config: { unit_system: { temperature: string }; time_zone: string };
  dockedSidebar?: string;
  connection: {
    subscribeMessage<T>(callback: (message: T) => void, message: Record<string, unknown>): Promise<() => void>;
  };
  callWS<T>(message: Record<string, unknown>): Promise<T>;
}

export interface Route {
  prefix: string;
  path: string;
}
