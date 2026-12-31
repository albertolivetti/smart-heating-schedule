/**
 * Pure logic of the days off calendar. Days are "YYYY-MM-DD" strings and
 * months "YYYY-MM"; the arithmetic is in UTC so no clock change can move a day.
 */
import type { DaysOff } from "./types";

const iso = (date: Date): string => date.toISOString().slice(0, 10);

export const addDays = (day: string, count: number): string => {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return iso(date);
};

export const addMonths = (month: string, count: number): string => {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return iso(date).slice(0, 7);
};

/** The days of a month, preceded by a null for each weekday before the 1st. */
export const monthGrid = (month: string): (string | null)[] => {
  const first = `${month}-01`;
  const blanks = (new Date(`${first}T00:00:00Z`).getUTCDay() + 6) % 7; // Monday first
  const cells: (string | null)[] = Array<null>(blanks).fill(null);
  for (let day = first; day.startsWith(month); day = addDays(day, 1)) cells.push(day);
  return cells;
};

export const isDayOff = (ranges: DaysOff[], day: string): boolean =>
  ranges.some((range) => range.start <= day && day <= range.end);

/**
 * What to remove and add so that `day` is no longer off. A longer range is cut
 * around it; parts that ended before today are dropped.
 */
export const withoutDay = (
  ranges: DaysOff[],
  day: string,
  today: string,
): { remove: DaysOff[]; add: DaysOff[] } => {
  const remove = ranges.filter((range) => range.start <= day && day <= range.end);
  const add = remove
    .flatMap((range) => [
      { start: range.start, end: addDays(day, -1) },
      { start: addDays(day, 1), end: range.end },
    ])
    .filter((part) => part.start <= part.end && part.end >= today);
  return { remove, add };
};
