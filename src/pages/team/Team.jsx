import { useState } from "react";
import api from "../../services/api";
import useList from "../../hooks/useList";
import { useAuth } from "../../context/AuthContext";
import { Title, State, Form } from "../../components/common/ui";
import { idOf, message, nameOf } from "../../utils/constants";
import { projectFields } from "../projects/fields";

const PERMISSIONS = ["project:create", "project:update", "task:create", "task:assign", "task:delete"];

function TeamPanel({ team }) {
  const { user } = useAuth();
  const url = `/teams/${idOf(team)}`;
  const { data, loading, error, reload } = useList(`${url}/members`);
  const [done, setDone] = useState("");
  const admin = team.owner === idOf(user);
  const canCreate = admin || data.some((m) => idOf(m.user) === idOf(user) && m.permissions.includes("project:create"));
  const act = async (request) => {
    try { await request(); await reload(); } catch (e) { window.alert(message(e)); }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <State loading={loading} error={error} empty={!data.length} text="No members yet.">
        <div className="card divide-y divide-slate-100">
          {data.map((m) => (
            <div key={idOf(m)} className="py-3">
              <div className="flex justify-between gap-3">
                <p className="font-semibold">{nameOf(m.user)} <span className="text-sm font-normal text-slate-500">{m.user?.email}</span></p>
                {admin && <button className="text-sm font-semibold text-rose-700" onClick={() => window.confirm("Remove member?") && act(() => api.delete(`${url}/members/${idOf(m.user)}`))}>Remove</button>}
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-xs">
                {PERMISSIONS.map((p) => (
                  <label key={p} className="flex items-center gap-1">
                    <input type="checkbox" disabled={!admin} checked={m.permissions.includes(p)}
                      onChange={(e) => act(() => api.put(`${url}/permissions/${idOf(m.user)}`, {
                        permissions: e.target.checked ? [...m.permissions, p] : m.permissions.filter((x) => x !== p),
                      }))} />
                    {p.replace(":", " ")}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </State>
      <div className="space-y-4">
        {admin && (
          <div className="card">
            <Form submit="Add member" fields={[{ name: "email", label: "Member email", type: "email", required: true }]}
              onSubmit={async (v) => { await api.post(`${url}/members`, v); await reload(); }} />
          </div>
        )}
        {canCreate && (
          <div className="card">
            {done && <p role="status" className="mb-2 text-sm text-emerald-700">{done}</p>}
            <Form submit="Create team project" fields={projectFields}
              onSubmit={async (v) => { await api.post("/projects", { ...v, teamId: idOf(team) }); setDone("Project created. See Projects."); }} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Teams() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useList("/teams");
  const [picked, setPicked] = useState("");
  const team = data.find((t) => idOf(t) === picked) || data[0];

  return (
    <>
      <Title>Teams</Title>
      {user.role === "admin" && (
        <div className="card mb-4 max-w-md">
          <Form submit="Create team" fields={[{ name: "name", label: "Team name", required: true }, { name: "description", label: "Description" }]}
            onSubmit={async (v) => { await api.post("/teams", v); await reload(); }} />
        </div>
      )}
      <State loading={loading} error={error} empty={!team} text="You're not in a team yet.">
        <div className="mb-4 flex flex-wrap gap-2">
          {data.map((t) => <button key={idOf(t)} className={`btn ${t === team ? "" : "btn-soft"}`} onClick={() => setPicked(idOf(t))}>{t.name}</button>)}
        </div>
        {team && <TeamPanel key={idOf(team)} team={team} />}
      </State>
    </>
  );
}