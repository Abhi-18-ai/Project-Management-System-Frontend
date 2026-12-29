import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({ className, ...props }) {
  const [show, setShow] = useState(false);

  return (
    <span className="relative mt-1 block">
      <input
        {...props}
        type={show ? "text" : "password"}
        className={`input pr-11 ${className ?? ""}`}
      />
      <button
        type="button"   // isse form submit nahi hoga
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 px-3 text-slate-500 hover:text-indigo-600"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </span>
  );
}