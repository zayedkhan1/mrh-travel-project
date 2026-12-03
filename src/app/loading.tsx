export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-64 rounded-xl bg-slate-200" />
        <div className="h-6 w-96 max-w-full rounded-lg bg-slate-100" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-64 rounded-2xl border border-slate-200 bg-surface"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
