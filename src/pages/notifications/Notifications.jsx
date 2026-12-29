import { useNavigate } from "react-router-dom";
import { useNotifications } from "../../context/NotificationContext";
import { Title } from "../../components/common/ui";
import { day, idOf, message } from "../../utils/constants";

export default function Notifications() {
  const { items, unread, markRead, markAll } = useNotifications();
  const navigate = useNavigate(); // ye line same hai

  const open = async (n) => {
    try {
      if (!n.readAt) await markRead(idOf(n));

      // yahan change hua hai
      if (n.resourceType === "team") navigate("/team");
      else if (n.resourceType === "task")
        navigate(`/projects/${n.project}/tasks/${n.resourceId}`);
      else navigate(`/projects/${n.project}`);
    } catch (e) {
      window.alert(message(e));
    }
  };

  return (
    <>
      <Title
        action={
          <button
            className="btn btn-soft"
            disabled={!unread}
            onClick={() => markAll().catch((e) => window.alert(message(e)))}
          >
            Mark all as read
          </button>
        }
      >
        Notifications
      </Title>
      {!items.length && (
        <p className="card text-sm text-slate-500">You're all caught up.</p>
      )}
      {items.map((n) => (
        <button
          key={idOf(n)}
          onClick={() => open(n)}
          className={`card mb-2 block w-full text-left text-sm ${n.readAt ? "" : "!border-indigo-300 !bg-indigo-50 font-semibold"}`}
        >
          {n.message || n.title}
          <span className="mt-1 block text-xs font-normal text-slate-500">
            {day(n.createdAt)}
          </span>
        </button>
      ))}
    </>
  );
}
