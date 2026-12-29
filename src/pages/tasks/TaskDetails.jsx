import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import useList from "../../hooks/useList";
import TaskForm from "../../components/common/TaskForm";
import { Title, State, Badge, Form, Modal } from "../../components/common/ui";
import { day, idOf, message, nameOf } from "../../utils/constants";

export default function TaskDetails() {
  const { projectId, taskId } = useParams();
  const url = `/projects/${projectId}/tasks/${taskId}`;
  const navigate = useNavigate();
  const comments = useList(`${url}/comments?limit=100`);
  const [task, setTask] = useState(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const load = useCallback(() => api.get(url).then((r) => setTask(r.data.data)).catch((e) => setError(message(e))), [url]);
  useEffect(() => { load(); }, [load]);

  const remove = async () => {
    if (!window.confirm("Delete this task?")) return;
    try { await api.delete(url); navigate(-1); } catch (e) { window.alert(message(e)); }
  };

  return (
    <State loading={!task && !error} error={error}>
      <Title action={<div className="flex gap-2">
        <button className="btn btn-soft" onClick={() => setEditing(true)}>Edit</button>
        <button className="btn btn-danger" onClick={remove}>Delete</button>
      </div>}>{task?.title}</Title>
      <div className="card mb-6 text-sm">
        <div className="flex gap-2"><Badge value={task?.status} /><Badge value={task?.priority} /></div>
        <p className="my-3">{task?.description}</p>
        <p className="text-slate-500">Due {day(task?.dueDate)}. Assigned to {nameOf(task?.assignedTo)}</p>
      </div>
      <h2 className="mb-3 text-lg font-bold">Comments</h2>
      {comments.data.map((c) => (
        <div key={idOf(c)} className="card mb-3 text-sm">
          <p className="font-semibold">{nameOf(c.author)} <span className="font-normal text-slate-500">{day(c.createdAt)}</span></p>
          <p className="mt-1">{c.content}</p>
        </div>
      ))}
      <div className="card">
        <Form submit="Add comment" fields={[{ name: "content", label: "Comment", type: "textarea", required: true }]}
          onSubmit={async (v) => { await api.post(`${url}/comments`, v); await comments.reload(); }} />
      </div>
      {editing && (
        <Modal title="Edit task" onClose={() => setEditing(false)}>
          <TaskForm projectId={projectId} task={task} onCancel={() => setEditing(false)}
            onDone={async () => { await load(); setEditing(false); }} />
        </Modal>
      )}
    </State>
  );
}
