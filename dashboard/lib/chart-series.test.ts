import { describe, expect, it } from "vitest";
import {
  formatAxisDate,
  formatTooltipDate,
  toChartRows,
} from "@/lib/chart-series";

describe("formatAxisDate", () => {
  it("returns the raw string for invalid dates", () => {
    expect(formatAxisDate("not-a-date")).toBe("not-a-date");
  });

  it("formats a valid ISO timestamp", () => {
    const out = formatAxisDate("2020-06-15T00:00:00.000Z");
    expect(out.length).toBeGreaterThan(0);
    expect(out).toMatch(/20/i);
  });
});

describe("formatTooltipDate", () => {
  it("returns the raw string for invalid dates", () => {
    expect(formatTooltipDate("")).toBe("");
  });

  it("formats a valid ISO timestamp", () => {
    const out = formatTooltipDate("2020-01-02T00:00:00.000Z");
    expect(out).toMatch(/2020/);
  });
});

describe("toChartRows", () => {
  it("maps rows and adds dateMs", () => {
    const rows = [
      { Date: "2020-01-02T00:00:00.000Z", Close_SP: 100, Close_Oil: 60 },
      { Date: "2020-01-03T00:00:00.000Z", Close_SP: 101, Close_Oil: 61 },
    ];
    const chart = toChartRows(rows);
    expect(chart).toHaveLength(2);
    expect(chart[0].Close_SP).toBe(100);
    expect(chart[0].Close_Oil).toBe(60);
    expect(chart[0].dateMs).toBe(new Date(rows[0].Date).getTime());
    expect(chart[1].dateMs).toBe(new Date(rows[1].Date).getTime());
  });
});
