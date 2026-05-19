import fs from "fs/promises";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("fs/promises", () => ({
  default: {
    readFile: vi.fn(),
  },
}));

describe("data loaders", () => {
  beforeEach(() => {
    vi.mocked(fs.readFile).mockReset();
  });

  it("loadPatternSummary parses JSON from disk", async () => {
    const summary = {
      total_days: 5378,
      doji_count: 500,
      engulfing_count: 489,
      doji_percentage: 9.3,
      engulfing_percentage: 9.09,
    };
    vi.mocked(fs.readFile).mockResolvedValue(JSON.stringify(summary));

    const { loadPatternSummary } = await import("@/lib/data");
    const result = await loadPatternSummary();

    expect(result).toEqual(summary);
    expect(fs.readFile).toHaveBeenCalledTimes(1);
    const calledPath = vi.mocked(fs.readFile).mock.calls[0][0] as string;
    expect(calledPath).toContain("pattern_summary.json");
  });

  it("loadMacroLongTerm parses array JSON", async () => {
    const series = [
      { Date: "2020-01-02T00:00:00.000Z", Close_SP: 100, Close_Oil: 50 },
    ];
    vi.mocked(fs.readFile).mockResolvedValue(JSON.stringify(series));

    const { loadMacroLongTerm } = await import("@/lib/data");
    const result = await loadMacroLongTerm();

    expect(result).toEqual(series);
    const calledPath = vi.mocked(fs.readFile).mock.calls[0][0] as string;
    expect(calledPath).toContain("macro_long_term.json");
  });
});
