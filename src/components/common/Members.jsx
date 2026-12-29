import api from "../../services/api";
import useList from "../../hooks/useList";
import { State, Form } from "./ui";
import { idOf, message, nameOf } from "../../utils/constants";

export default function Members({ projectId }) {
  const url = `/projects/${projectId}/members`;
  const { data, loading, error, reload } = useList(url);
  const tasks = useList(`/projects/${projectId}/tasks?limit=100`);

  const remove = async (id) => {
    if (!window.confirm("Remove this member?")) return;
    try { await api.delete(`${url}/${id}`); reload(); } catch (e) { window.alert(message(e)); }
  };

  const setRole = async (id, role) => {
    try { await api.patch(`${url}/${id}`, { role }); reload(); } catch (e) { window.alert(message(e)); }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <State loading={loading} error={error} empty={!data.length} text="No members yet. Add one by email.">
        <div className="card divide-y divide-slate-100">
          {data.map((m) => {
            const u = m.user || m;
            const assigned = tasks.data.filter((t) => idOf(t.assignedTo) === idOf(u) || t.assignedTo === idOf(u));
            return (
              <div key={idOf(u)} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold">{nameOf(u)}</p>
                  <p className="text-sm text-slate-500">{u.email}, {assigned.length} tasks</p>
                  <p className="text-xs text-slate-500">{assigned.map((t) => t.title).join(", ")}</p>
                </div>
                <select aria-label={`Role of ${nameOf(u)}`} className="input ml-auto !w-auto" value={m.role} onChange={(e) => setRole(idOf(u), e.target.value)}>
                  {["manager", "member", "viewer"].map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <button className="btn btn-danger" onClick={() => remove(idOf(u))}>Remove</button>
              </div>
            );
          })}
        </div>
      </State>
      <div className="card self-start">
        <Form submit="Add member" onSubmit={async (v) => { await api.post(url, v); await reload(); }}
          fields={[{ name: "email", label: "Member email", type: "email", required: true }, { name: "role", label: "Role", options: ["member", "manager", "viewer"] }]} />
      </div>
    </div>
  );
}
