export const Loader = ({ full = false }) => (
  <div role="status" className={`flex flex-col items-center justify-center gap-3 ${full ? "min-h-screen" : "py-12"}`}>
    <div className="flex h-10 items-end gap-1.5" aria-hidden="true">
      {["bg-indigo-500", "bg-sky-400", "bg-emerald-500"].map((color, i) => (
        <span key={color} className={`loader-bar h-full w-2.5 rounded-full ${color}`} style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </div>
    <p className="text-sm font-semibold text-slate-500">Loading…</p>
  </div>
);

export const Skeleton = () => (
  <div role="status" aria-label="Loading" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {[1, 2, 3].map((n) => (
      <div key={n} className="card animate-pulse motion-reduce:animate-none">
        <div className="h-4 w-2/3 rounded bg-slate-200" />
        <div className="mt-4 h-3 w-full rounded bg-slate-100" />
        <div className="mt-2 h-3 w-4/5 rounded bg-slate-100" />
        <div className="mt-5 h-3 w-1/3 rounded bg-indigo-100" />
      </div>
    ))}
  </div>
);