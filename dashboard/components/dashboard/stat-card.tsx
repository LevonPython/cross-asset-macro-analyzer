import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  accent?: "blue" | "red" | "amber" | "emerald";
};

const accentRing: Record<NonNullable<StatCardProps["accent"]>, string> = {
  blue: "ring-blue-500/25 bg-blue-500/10 text-blue-300",
  red: "ring-red-500/25 bg-red-500/10 text-red-300",
  amber: "ring-amber-500/25 bg-amber-500/10 text-amber-200",
  emerald: "ring-emerald-500/25 bg-emerald-500/10 text-emerald-300",
};

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = "blue",
}: StatCardProps) {
  return (
    <div className="glass-panel group relative overflow-hidden p-5 transition hover:border-white/15">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            {title}
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {value}
          </p>
          {subtitle ? (
            <p className="mt-1 text-xs text-zinc-500">{subtitle}</p>
          ) : null}
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${accentRing[accent]}`}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/[0.03] blur-2xl transition group-hover:bg-white/[0.06]"
      />
    </div>
  );
}
