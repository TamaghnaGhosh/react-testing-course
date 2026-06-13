import { describe, expect, it } from "vitest";
import { formatNumber } from "./formatNumber";

describe("formatNumber", () => {
  it("returns a number as a string when between 1,000 and 1,000,000", () => {
    expect(formatNumber(500)).toBe("500");
  });

  it("returns numbers in the thousands as K", () => {
    expect(formatNumber(1500)).toBe("1.5K");
  });

  it("returns numbers in the millions as M", () => {
    expect(formatNumber(2_500_000)).toBe("2.5M");
  });

  it("handles exactly 1000", () => {
    expect(formatNumber(1000)).toBe("1.0K");
  });
});
