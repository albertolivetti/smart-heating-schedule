import { describe, expect, it } from "vitest";

import { addMonths, isDayOff, monthGrid, withoutDay } from "../src/days";
import { scheduleDay } from "../src/schedule";

describe("month calendar", () => {
  it("starts the week on Monday and holds every day", () => {
    const cells = monthGrid("2027-01"); // 1 January 2027 is a Friday
    expect(cells.slice(0, 5)).toEqual([null, null, null, null, "2027-01-01"]);
    expect(cells.at(-1)).toBe("2027-01-31");
  });

  it("moves across years", () => {
    expect(addMonths("2026-12", 1)).toBe("2027-01");
    expect(addMonths("2027-01", -1)).toBe("2026-12");
  });
});

describe("removing a day off", () => {
  const ranges = [{ start: "2027-01-04", end: "2027-01-08" }];

  it("cuts a range around the day", () => {
    expect(withoutDay(ranges, "2027-01-06", "2027-01-01")).toEqual({
      remove: ranges,
      add: [
        { start: "2027-01-04", end: "2027-01-05" },
        { start: "2027-01-07", end: "2027-01-08" },
      ],
    });
  });

  it("drops the part already past", () => {
    expect(withoutDay(ranges, "2027-01-06", "2027-01-06").add).toEqual([
      { start: "2027-01-07", end: "2027-01-08" },
    ]);
  });

  it("knows which days are off", () => {
    expect(isDayOff(ranges, "2027-01-08")).toBe(true);
    expect(isDayOff(ranges, "2027-01-09")).toBe(false);
  });
});

describe("day of the schedule", () => {
  it("is Sunday on a free day", () => {
    expect(scheduleDay(3, false)).toBe("thu");
    expect(scheduleDay(3, true)).toBe("sun");
  });
});
