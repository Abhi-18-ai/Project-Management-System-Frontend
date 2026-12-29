import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../services/api";
import { Form } from "../../components/common/ui";
import AuthShell from "./AuthShell";

export default function Password() {
  const { token } = useParams();
  const [done, setDone] = useState("");
  const send = async (v) => {
    await api.post(token ? `/auth/reset-password/${token}` : "/auth/forgot-password", v);
    setDone(token ? "If this email is registered, a reset link has been sent. Check your inbox and spam folder." : "Your password has been reset. You can now sign in with your new password.");
  };
  return (
    <AuthShell title={token ? "Set a new password" : "Reset password"} footer={<Link to="/login">Back to sign in</Link>}>
      {done ? <p role="status" className="card">{done}</p> : (
        <Form key={token || "email"} onSubmit={send} submit={token ? "Save password" : "Send reset link"}
          fields={[token ? { name: "password", label: "New password", type: "password", min: 8, required: true } : { name: "email", label: "Email", type: "email", required: true }]} />
      )}
    </AuthShell>
  );
}
