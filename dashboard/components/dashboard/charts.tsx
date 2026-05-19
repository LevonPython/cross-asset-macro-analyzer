"use client";

import { useMemo } from "react";
import type { MacroSeriesRow } from "@/lib/data";
import {
  formatAxisDate,
  formatTooltipDate,
  toChartRows,
  type ChartRow,
} from "@/lib/chart-series";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const chartTooltipStyle = {
  backgroundColor: "rgba(15, 23, 42, 0.92)",
  border: "1px solid rgba(148, 163, 184, 0.18)",
  borderRadius: "12px",
  fontSize: "12px",
  boxShadow: "0 18px 48px rgba(0,0,0,0.45)",
};

export function MacroDecouplingChart({ data }: { data: MacroSeriesRow[] }) {
  const chartData = useMemo(() => toChartRows(data), [data]);

  return (
    <div className="h-[min(520px,70vh)] w-full min-h-[320px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 10, right: 18, left: 6, bottom: 8 }}
        >
          <CartesianGrid
            strokeDasharray="3 6"
            stroke="rgba(148,163,184,0.12)"
            vertical={false}
          />
          <XAxis
            dataKey="dateMs"
            type="number"
            domain={["dataMin", "dataMax"]}
            scale="time"
            tickFormatter={(ms) => formatAxisDate(new Date(ms).toISOString())}
            stroke="#71717a"
            tick={{ fill: "#a1a1aa", fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: "rgba(148,163,184,0.2)" }}
            minTickGap={28}
          />
          <YAxis
            yAxisId="left"
            stroke="#60a5fa"
            tick={{ fill: "#93c5fd", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={56}
            domain={["auto", "auto"]}
            tickFormatter={(v) =>
              typeof v === "number" ? v.toLocaleString() : String(v)
            }
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            stroke="#f87171"
            tick={{ fill: "#fca5a5", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={56}
            domain={["auto", "auto"]}
            tickFormatter={(v) =>
              typeof v === "number" ? v.toLocaleString() : String(v)
            }
          />
          <Tooltip
            contentStyle={chartTooltipStyle}
            labelFormatter={(_, payload) => {
              const first = payload?.[0]?.payload as ChartRow | undefined;
              return first ? formatTooltipDate(first.Date) : "";
            }}
            formatter={(value: number, name: string) => {
              const label =
                name === "Close_SP"
                  ? "S&P 500"
                  : name === "Close_Oil"
                    ? "Crude oil"
                    : name;
              const formatted =
                typeof value === "number" ? value.toLocaleString() : value;
              return [formatted, label];
            }}
          />
          <Legend
            wrapperStyle={{ paddingTop: 12 }}
            formatter={(value) =>
              value === "Close_SP"
                ? "S&P 500 (left)"
                : value === "Close_Oil"
                  ? "Crude oil (right)"
                  : value
            }
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="Close_SP"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
            isAnimationActive={false}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="Close_Oil"
            stroke="#ef4444"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CrisisNormalizedChart({
  data,
  title,
  caption,
}: {
  data: MacroSeriesRow[];
  title: string;
  caption?: string;
}) {
  const chartData = useMemo(() => toChartRows(data), [data]);

  return (
    <div className="flex h-full min-h-[300px] flex-col">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 px-1">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        {caption ? (
          <span className="text-xs text-zinc-500">{caption}</span>
        ) : null}
      </div>
      <div className="relative min-h-[280px] flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 8, right: 12, left: 4, bottom: 4 }}
          >
            <CartesianGrid
              strokeDasharray="3 6"
              stroke="rgba(148,163,184,0.12)"
              vertical={false}
            />
            <XAxis
              dataKey="dateMs"
              type="number"
              domain={["dataMin", "dataMax"]}
              scale="time"
              tickFormatter={(ms) => formatAxisDate(new Date(ms).toISOString())}
              stroke="#71717a"
              tick={{ fill: "#a1a1aa", fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: "rgba(148,163,184,0.2)" }}
              minTickGap={20}
            />
            <YAxis
              stroke="#a1a1aa"
              tick={{ fill: "#a1a1aa", fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              width={44}
              domain={["auto", "auto"]}
              tickFormatter={(v) =>
                typeof v === "number" ? `${v.toFixed(0)}` : String(v)
              }
            />
            <Tooltip
              contentStyle={chartTooltipStyle}
              labelFormatter={(_, payload) => {
                const first = payload?.[0]?.payload as ChartRow | undefined;
                return first ? formatTooltipDate(first.Date) : "";
              }}
              formatter={(value: number, name: string) => {
                const label =
                  name === "Close_SP" ? "S&P 500 (idx)" : "Oil (idx)";
                const formatted =
                  typeof value === "number" ? value.toFixed(2) : value;
                return [formatted, label];
              }}
            />
            <Legend
              formatter={(value) =>
                value === "Close_SP" ? "S&P 500" : "Crude oil"
              }
            />
            <Line
              type="monotone"
              dataKey="Close_SP"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 3 }}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="Close_Oil"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 3 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
