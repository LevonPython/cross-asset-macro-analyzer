export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="animate-pulse space-y-8">
        <div className="h-32 rounded-2xl bg-zinc-800/60" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-xl bg-zinc-800/60" />
          ))}
        </div>
        <div className="h-[420px] rounded-2xl bg-zinc-800/60" />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="h-[360px] rounded-2xl bg-zinc-800/60" />
          <div className="h-[360px] rounded-2xl bg-zinc-800/60" />
        </div>
      </div>
    </div>
  );
}
