import { useState } from "react";
import { TONE, label, message } from "../../utils/constants";
import { Skeleton } from "./Loader";
import PasswordInput from "./PasswordInput";


export const Title = ({ children, action }) => (
  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
      {children}
    </h1>
    {action}
  </div>
);

export const Badge = ({ value }) => (
  <span
    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONE[value] || TONE.todo}`}
  >
    {label(value)}
  </span>
);

export const State = ({ loading, error, empty, text, children }) => {
  if (loading) return <Skeleton />;
  if (error)
    return (
      <p role="alert" className="card text-sm text-rose-700">
        {error}
      </p>
    );
  if (empty) return <p className="card text-sm text-slate-500">{text}</p>;
  return children;
};

export const Select = ({ options, all, ...props }) => (
  <select className="input !w-auto" {...props}>
    {all && <option value="">{all}</option>}
    {options.map((o) => (
      <option key={o} value={o}>
        {label(o)}
      </option>
    ))}
  </select>
);

// fields: { name, label, type, options, required }
export const Form = ({ fields, initial = {}, submit, onSubmit, onCancel }) => {
  const start = () =>
    Object.fromEntries(
      fields.map((f) => [
        f.name,
        f.type === "date"
          ? (initial[f.name] || "").slice(0, 10)
          : initial[f.name] ||
            (Array.isArray(f.options?.[0])
              ? f.options[0][0]
              : f.options?.[0]) ||
            "",
      ]),
    );
  const [values, setValues] = useState(start);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      // empty optional fields are not sent
      await onSubmit(
        Object.fromEntries(
          Object.entries(values).filter(([k, v]) => v !== "" || initial[k]),
        ),
      );
      setValues(start());
    } catch (err) {
      setError(message(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handle} className="grid gap-4">
      {error && (
        <p
          role="alert"
          className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700"
        >
          {error}
        </p>
      )}
      {fields.map((f) => {
        const props = {
          className: "input mt-1",
          value: values[f.name],
          required: f.required,
          onChange: (e) => setValues({ ...values, [f.name]: e.target.value }),
        };
        return (
          <label key={f.name} className="text-sm font-semibold text-slate-700">
            {f.label}
            {f.options ? (
              <select {...props}>
                {f.options.map((o) => {
                  const [v, text] = Array.isArray(o) ? o : [o, label(o)];
                  return (
                    <option key={v} value={v}>
                      {text}
                    </option>
                  );
                })}
              </select>
            ) : f.type === "textarea" ? (
              <textarea rows={3} {...props} />
            ) : f.type === "password" ? (
              <PasswordInput {...props} minLength={f.min} />   // eye button wala
            ) : (
              <input type={f.type || "text"} minLength={f.min} {...props} />
            )}
          </label>
        );
      })}
      <div className="flex gap-2">
        <button className="btn gap-2" disabled={busy}>
          {busy && (
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
            />
          )}
          {busy ? "Please wait…" : submit}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-soft" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export const Modal = ({ title, onClose, children }) => (
  <div
    className="fixed inset-0 z-30 flex items-center justify-center bg-indigo-950/50 p-4"
    onKeyDown={(e) => e.key === "Escape" && onClose()}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="card max-h-[90vh] w-full max-w-md overflow-y-auto"
    >
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </div>
  </div>
);
