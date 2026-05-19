import fs from "fs/promises";
import path from "path";

/** Daily aligned row: S&P 500 close vs crude oil close (levels). */
export type MacroSeriesRow = {
  Date: string;
  Close_SP: number;
  Close_Oil: number;
};

/** Aggregated pattern detection stats from the Python pipeline. */
export type PatternSummary = {
  total_days: number;
  doji_count: number;
  engulfing_count: number;
  doji_percentage: number;
  engulfing_percentage: number;
};

const dataDir = path.join(process.cwd(), "public", "data");

async function readJsonFile<T>(filename: string): Promise<T> {
  const filePath = path.join(dataDir, filename);
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

export async function loadMacroLongTerm(): Promise<MacroSeriesRow[]> {
  return readJsonFile<MacroSeriesRow[]>("macro_long_term.json");
}

export async function loadCrisis2008(): Promise<MacroSeriesRow[]> {
  return readJsonFile<MacroSeriesRow[]>("crisis_2008.json");
}

export async function loadCrisis2020(): Promise<MacroSeriesRow[]> {
  return readJsonFile<MacroSeriesRow[]>("crisis_2020.json");
}

export async function loadPatternSummary(): Promise<PatternSummary> {
  return readJsonFile<PatternSummary>("pattern_summary.json");
}
