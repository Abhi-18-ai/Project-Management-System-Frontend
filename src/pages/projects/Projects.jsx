import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import useList from "../../hooks/useList";
import { Title, State, Badge, Select, Form, Modal } from "../../components/common/ui";
import { PROJECT_STATUS, day, idOf } from "../../utils/constants";
import { projectFields } from "./fields";

const SIZE = 9;

export default function Projects() {
  const { data, loading, error, reload } = useList("/projects?limit=100");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const found = data.filter((p) => p.name?.toLowerCase().includes(query.toLowerCase()) && (!status || p.status === status));
  const pages = Math.max(1, Math.ceil(found.length / SIZE));
  const current = Math.min(page, pages);

  return (
    <>
      <Title action={<button className="btn" onClick={() => setCreating(true)}>New project</button>}>Projects</Title>
      <div className="mb-4 flex flex-wrap gap-3">
        <input className="input !w-64" aria-label="Search projects" placeholder="Search projects" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
        <Select aria-label="Status" all="All statuses" options={PROJECT_STATUS} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} />
      </div>
      <State loading={loading} error={error} empty={!found.length} text="No projects found. Create one to get started.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {found.slice((current - 1) * SIZE, current * SIZE).map((p) => (
            <Link key={idOf(p)} to={`/projects/${idOf(p)}`} className="card hover:border-indigo-400">
              <div className="flex items-start justify-between gap-2"><h2 className="font-bold">{p.name}</h2><Badge value={p.status} /></div>
              <p className="mt-2 line-clamp-2 text-sm text-slate-500">{p.description || "No description"}</p>
              <p className="mt-4 text-xs font-semibold text-slate-500">Created {day(p.createdAt)}</p>
            </Link>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-center gap-3 text-sm">
          <button className="btn btn-soft" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
          Page {current} of {pages}
          <button className="btn btn-soft" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
        </div>
      </State>
      {creating && (
        <Modal title="New project" onClose={() => setCreating(false)}>
          <Form fields={projectFields} submit="Create project" onCancel={() => setCreating(false)}
            onSubmit={async (v) => { await api.post("/projects", v); await reload(); setCreating(false); }} />
        </Modal>
      )}
    </>
  );
}
