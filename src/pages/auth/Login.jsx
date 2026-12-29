import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Form } from "../../components/common/ui";
import AuthShell from "./AuthShell";

export default function Login() {
  const { user, login } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return (
    <AuthShell title="Sign in" footer={<><Link to="/forgot-password">Forgot password?</Link><p className="mt-2">New here? <Link to="/register">Create account</Link></p></>}>
      <Form submit="Sign in" onSubmit={(v) => login(v.email, v.password)}
        fields={[{ name: "email", label: "Email", type: "email", required: true }, { name: "password", label: "Password", type: "password", required: true }]} />
    </AuthShell>
  );
}
