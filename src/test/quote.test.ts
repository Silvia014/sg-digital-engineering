import { describe, expect, it } from "vitest";

import { calculateEstimate, formatEuro } from "@/lib/quote";

describe("quote estimator", () => {
  it("adds the published starting prices for selected one-off services", () => {
    expect(calculateEstimate(["websites", "ecommerce"])).toEqual({
      oneOff: 1300,
      monthly: 0,
      hasCustom: false,
    });
  });

  it("keeps monthly maintenance separate from the one-off total", () => {
    expect(calculateEstimate(["maintenance"])).toEqual({
      oneOff: 0,
      monthly: 59,
      hasCustom: false,
    });
  });

  it("does not turn custom hospitality work into a numeric price", () => {
    expect(calculateEstimate(["hospitality"])).toEqual({
      oneOff: 0,
      monthly: 0,
      hasCustom: true,
    });
  });

  it("formats whole euro amounts without decimals", () => {
    expect(formatEuro(1200)).toBe("€1,200");
  });
});