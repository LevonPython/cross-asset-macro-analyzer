import {
  Activity,
  BarChart3,
  CandlestickChart,
  Flame,
} from "lucide-react";
import {
  CrisisNormalizedChart,
  MacroDecouplingChart,
} from "@/components/dashboard/charts";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  loadCrisis2008,
  loadCrisis2020,
  loadMacroLongTerm,
  loadPatternSummary,
} from "@/lib/data";

export default async function HomePage() {
  const [macroLongTerm, crisis2008, crisis2020, patternSummary] =
    await Promise.all([
      loadMacroLongTerm(),
      loadCrisis2008(),
      loadCrisis2020(),
      loadPatternSummary(),
    ]);

  const fmtPct = (n: number) =>
    `${Number.isFinite(n) ? n.toFixed(2) : "—"}%`;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Hero */}
      <header className="glass-panel relative overflow-hidden p-8 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
              <Activity className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
              Portfolio · cross-asset macro analyzer
            </div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Quantitative Macro &amp; Pattern Analyzer
            </h1>
            <p className="text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
              A practitioner-style view of multi-decade{" "}
              <span className="text-zinc-200">equity–commodity dynamics</span>,
              stress-window normalization around systemic shocks, and the
              historical footprint of{" "}
              <span className="text-zinc-200">
                algorithmically detected price-action patterns
              </span>{" "}
              (Doji + Engulfing) across aligned trading days.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-400">
            <div className="flex items-center gap-2 text-zinc-200">
              <BarChart3 className="h-4 w-4 text-blue-400" aria-hidden />
              <span className="font-medium">Dataset</span>
            </div>
            <p className="max-w-xs leading-relaxed">
              Charts hydrate from static exports in{" "}
              <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-zinc-300">
                /public/data
              </code>
              — produced by the Python / Jupyter research pipeline.
            </p>
          </div>
        </div>
      </header>

      {/* KPI row */}
      <section
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Pattern detection summary"
      >
        <StatCard
          title="Total days analyzed"
          value={patternSummary.total_days.toLocaleString()}
          subtitle="Aligned S&P 500 · crude oil sessions"
          icon={BarChart3}
          accent="blue"
        />
        <StatCard
          title="Doji detection rate"
          value={fmtPct(patternSummary.doji_percentage)}
          subtitle={`${patternSummary.doji_count.toLocaleString()} flagged sessions`}
          icon={CandlestickChart}
          accent="amber"
        />
        <StatCard
          title="Engulfing detection rate"
          value={fmtPct(patternSummary.engulfing_percentage)}
          subtitle={`${patternSummary.engulfing_count.toLocaleString()} flagged sessions`}
          icon={Flame}
          accent="red"
        />
      </section>

      {/* Macro dual-axis */}
      <section className="mt-12 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              Macro decoupling · long-term levels
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-zinc-500">
              Dual-axis price paths highlight regimes where equities and crude
              diverge or re-correlate — left axis S&amp;P 500 (blue), right axis
              crude oil (red).
            </p>
          </div>
          <div className="text-xs text-zinc-500">
            <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono">
              n = {macroLongTerm.length.toLocaleString()} bars
            </span>
          </div>
        </div>
        <div className="glass-panel p-4 sm:p-6">
          <MacroDecouplingChart data={macroLongTerm} />
        </div>
      </section>

      {/* Crisis stress */}
      <section className="mt-14 space-y-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            Crisis behavior · normalized stress tests
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-zinc-500">
            Each window is rebased to <span className="text-zinc-300">100</span>{" "}
            at inception to compare percentage drawdowns and recovery shape
            across the two macro shocks.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="glass-panel p-4 sm:p-6">
            <CrisisNormalizedChart
              data={crisis2008}
              title="2008 · Global Financial Crisis"
              caption="Structural volatility · extended decoupling risk"
            />
          </div>
          <div className="glass-panel p-4 sm:p-6">
            <CrisisNormalizedChart
              data={crisis2020}
              title="2020 · COVID-19 crash"
              caption="Liquidity shock · correlated gap episode"
            />
          </div>
        </div>
      </section>

      <footer className="mt-16 border-t border-white/10 pt-8 text-center text-xs text-zinc-600">
        Built with Next.js App Router · Tailwind · Recharts · Lucide. For
        research and demonstration purposes only — not investment advice.
      </footer>
    </main>
  );
}
