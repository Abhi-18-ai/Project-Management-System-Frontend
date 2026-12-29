export default function AuthShell({ title, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-center bg-indigo-950 p-16 text-white lg:flex">
        <h2 className="text-4xl font-extrabold leading-tight">Every task, from to-do to done.</h2>
        <div className="mt-10 grid grid-cols-4 gap-2 text-sm font-semibold text-indigo-950">
          {[["To do", "bg-slate-200"], ["In progress", "bg-sky-300"], ["Review", "bg-amber-300"], ["Completed", "bg-emerald-300"]].map(([t, c]) => (
            <div key={t} className={`rounded-lg p-3 ${c}`}>{t}</div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <h1 className="mb-6 text-2xl font-extrabold text-slate-900">{title}</h1>
          {children}
          <div className="mt-5 text-sm text-slate-600 [&_a]:font-semibold [&_a]:text-indigo-700">{footer}</div>
        </div>
      </div>
    </div>
  );
}
