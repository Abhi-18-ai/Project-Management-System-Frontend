import { Link } from "react-router-dom";
import useList from "../../hooks/useList";
import useAllTasks from "../../hooks/useAllTasks";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";
import { Title, State, Badge } from "../../components/common/ui";
import { TASK_STATUS, day, idOf, isOverdue, label } from "../../utils/constants";

const BAR = { todo: "bg-slate-300", in_progress: "bg-sky-400", completed: "bg-emerald-500",review: "bg-amber-400"};

function Tasks({ title, list }) {
  return (
    <section className="card">
      <h2 className="mb-3 font-bold">{title}</h2>
      {!list.length && <p className="text-sm text-slate-500">Nothing here yet.</p>}
      {list.map((t) => (
        <Link key={idOf(t)} to={`/projects/${t.project}/tasks/${idOf(t)}`} className="flex items-center justify-between gap-3 border-t border-slate-100 py-2.5 text-sm">
          <span className="truncate font-medium">{t.title}</span>
          <span className="flex shrink-0 items-center gap-2 text-slate-500">{day(t.dueDate)}<Badge value={t.status} /></span>
        </Link>
      ))}
    </section>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const { items } = useNotifications();
  const projects = useList("/projects?limit=100");
  const tasks = useAllTasks();
  const all = tasks.data;
  const done = all.filter((t) => t.status === "completed").length;
  const stats = [["Total projects", projects.data.length], ["Active projects", projects.data.filter((p) => p.status === "active").length],
    ["Total tasks", all.length], ["Completed", done], ["Pending", all.length - done], ["Overdue", all.filter(isOverdue).length]];
  const upcoming = all.filter((t) => t.status !== "completed" && t.dueDate && !isOverdue(t))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5);
  const recent = [...all].sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || "")).slice(0, 5);

  return (
    <>
      <Title>Welcome back, {user?.username || user?.email}</Title>
      <State loading={projects.loading || tasks.loading} error={projects.error || tasks.error}>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {stats.map(([name, n]) => (
            <div key={name} className="card">
              <p className="text-sm text-slate-500">{name}</p>
              <p className={`mt-1 text-3xl font-extrabold ${name === "Overdue" && n ? "text-rose-600" : "text-indigo-950"}`}>{n}</p>
            </div>
          ))}
        </div>
        <section className="card my-4">
          <h2 className="mb-3 font-bold">Task pipeline</h2>
          <div className="flex h-4 overflow-hidden rounded-full bg-slate-100">
            {TASK_STATUS.map((s) => <div key={s} className={BAR[s]} style={{ width: `${(all.filter((t) => t.status === s).length / (all.length || 1)) * 100}%` }} />)}
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            {TASK_STATUS.map((s) => (
              <span key={s} className="flex items-center gap-2"><i className={`size-3 rounded-full ${BAR[s]}`} />{label(s)}: {all.filter((t) => t.status === s).length}</span>
            ))}
          </div>
        </section>
        <div className="grid gap-4 lg:grid-cols-2">
          <Tasks title="Upcoming deadlines" list={upcoming} />
          <Tasks title="Recently updated" list={recent} />
          <section className="card lg:col-span-2">
            <h2 className="mb-2 font-bold">Recent notifications</h2>
            {items.slice(0, 4).map((n) => <p key={idOf(n)} className="border-t border-slate-100 py-2 text-sm">{n.message || n.title}</p>)}
            {!items.length && <p className="text-sm text-slate-500">You're all caught up.</p>}
          </section>
        </div>
      </State>
    </>
  );
}
