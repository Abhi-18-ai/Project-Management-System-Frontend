import { Link } from "react-router-dom";
import api from "../../services/api";
import { Badge } from "./ui";
import { TASK_STATUS, idOf, label, message } from "../../utils/constants";

export default function Board({ data, reload }) {
  const drop = async (e, status) => {
    const task = data.find((t) => idOf(t) === e.dataTransfer.getData("id"));
    if (!task || task.status === status) return;
    try { await api.patch(`/projects/${task.project}/tasks/${idOf(task)}`, { status }); reload(); }
    catch (err) { window.alert(message(err)); }
  };
  return (
    <div className="mb-6 grid gap-3 md:grid-cols-4">
      {TASK_STATUS.map((s) => (
        <div key={s} onDragOver={(e) => e.preventDefault()} onDrop={(e) => drop(e, s)} className="min-h-32 rounded-xl bg-slate-100 p-3">
          <h3 className="mb-2 text-sm font-bold">{label(s)}</h3>
          {data.filter((t) => t.status === s).map((t) => (
            <Link key={idOf(t)} to={`/projects/${t.project}/tasks/${idOf(t)}`} draggable
              onDragStart={(e) => e.dataTransfer.setData("id", idOf(t))} className="card mb-2 block !p-3 text-sm font-semibold">
              <p className="mb-2">{t.title}</p><Badge value={t.priority} />
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}