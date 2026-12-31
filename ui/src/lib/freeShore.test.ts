import { describe, expect, it } from "vitest";
import { SHORE_FREE_DAY, SHORE_FREE_UNTIL, shoreIsFree } from "./freeShore";

describe("the day watching from ashore stops being free", () => {
  it("is over only once the printed day is over in the last time zone that has it", () => {
    // UTC-12 is the last place on earth to finish a day.
    const lastMidnight = Date.parse("2027-06-02T00:00:00-12:00");
    expect(SHORE_FREE_UNTIL).toBe(lastMidnight);
    expect(shoreIsFree(lastMidnight - 1)).toBe(true);
    expect(shoreIsFree(lastMidnight)).toBe(false);
  });

  it("prints the last free day, not the day after it", () => {
    const lastFreeMoment = new Date(SHORE_FREE_UNTIL - 1);
    const printed = lastFreeMoment.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Etc/GMT+12",
    });
    expect(SHORE_FREE_DAY.replace(/\u00a0/g, " ")).toBe(printed);
  });
});
