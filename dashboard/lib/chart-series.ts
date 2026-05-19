import type { MacroSeriesRow } from "@/lib/data";

export type ChartRow = MacroSeriesRow & {
  dateMs: number;
};

export function formatAxisDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    year: "2-digit",
    month: "short",
  });
}

export function formatTooltipDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function toChartRows(rows: MacroSeriesRow[]): ChartRow[] {
  return rows.map((r) => {
    const d = new Date(r.Date);
    return {
      ...r,
      dateMs: d.getTime(),
    };
  });
}
