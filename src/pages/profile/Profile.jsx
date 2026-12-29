import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Title } from "../../components/common/ui";
import { day } from "../../utils/constants";

// Read-only: the backend has no profile update route yet.
export default function Profile() {
  const { user } = useAuth();
  return (
    <>
      <Title>Profile</Title>
      <dl className="card grid max-w-md gap-3 text-sm">
        {[["Username", user.username], ["Email", user.email], ["Role", user.role], ["Last login", day(user.lastLoginAt)]].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4"><dt className="text-slate-500">{k}</dt><dd className="font-semibold">{v}</dd></div>
        ))}
      </dl>
      <Link to="/settings" className="btn btn-soft mt-4">Manage sessions</Link>
    </>
  );
}
