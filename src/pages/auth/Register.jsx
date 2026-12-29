import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { Form } from "../../components/common/ui";
import AuthShell from "./AuthShell";

export default function Register() {
  const navigate = useNavigate();
  return (
    <AuthShell title="Create account" footer={<>Have an account? <Link to="/login">Sign in</Link></>}>
      <Form submit="Create account"
        onSubmit={async (v) => { await api.post("/auth/register", v); navigate("/login"); }}
        fields={[{ name: "username", label: "Username", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "password", label: "Password", type: "password", min: 8, required: true }]} />
    </AuthShell>
  );
}
