import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { Badge, Select, State } from "./ui";
import { PRIORITY, TASK_STATUS, day, idOf, isOverdue, message } from "../../utils/constants";

export default function TaskList({ data, loading, error, reload }) {
  const [f, setF] = useState({ q: "", status: "", priority: "", sort: "due-date" });
  const set = (key) => (e) => setF({ ...f, [key]: e.target.value });
  const list = data
    .filter((t) => t.title?.toLowerCase().includes(f.q.toLowerCase()) && (!f.status || t.status === f.status) && (!f.priority || t.priority === f.priority))
    .sort((a, b) => f.sort === "priority" ? PRIORITY.indexOf(b.priority) - PRIORITY.indexOf(a.priority) : (a.dueDate || "9999").localeCompare(b.dueDate || "9999"));

  const path = (t) => `/projects/${t.project}/tasks/${idOf(t)}`;
  const update = async (t, status) => {
    try { await api.patch(path(t), { status }); reload(); } catch (e) { window.alert(message(e)); }
  };

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-3">
        <input className="input !w-56" aria-label="Search tasks" placeholder="Search tasks" value={f.q} onChange={set("q")} />
        <Select aria-label="Status" all="All statuses" options={TASK_STATUS} value={f.status} onChange={set("status")} />
        <Select aria-label="Priority" all="All priorities" options={PRIORITY} value={f.priority} onChange={set("priority")} />
        <Select aria-label="Sort by" options={["due-date", "priority"]} value={f.sort} onChange={set("sort")} />
      </div>
      <State loading={loading} error={error} empty={!list.length} text="No tasks match. Add one from a project.">
        <div className="card divide-y divide-slate-100">
          {list.map((t) => (
            <div key={idOf(t)} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <Link to={path(t)} className="font-semibold hover:text-indigo-700">{t.title}</Link>
              <div className="flex items-center gap-3 text-sm">
                <span className={isOverdue(t) ? "font-semibold text-rose-600" : "text-slate-500"}>{day(t.dueDate)}</span>
                <Badge value={t.priority} />
                <Select aria-label={`Status of ${t.title}`} options={TASK_STATUS} value={t.status} onChange={(e) => update(t, e.target.value)} />
              </div>
            </div>
          ))}
        </div>
      </State>
    </>
  );
}
