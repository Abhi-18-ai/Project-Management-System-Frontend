import { useAuth } from "../../context/AuthContext";
import { Title } from "../../components/common/ui";
import { message } from "../../utils/constants";

export default function Settings() {
  const { logout } = useAuth();
  return (
    <>
      <Title>Settings</Title>
      <div className="card">
        <h2 className="font-bold">Sessions</h2>
        <p className="my-2 text-sm text-slate-500">Sign out on every device where you are logged in.</p>
        <button className="btn btn-danger" onClick={() => logout(true).catch((e) => window.alert(message(e)))}>Logout from all devices</button>
      </div>
    </>
  );
}
