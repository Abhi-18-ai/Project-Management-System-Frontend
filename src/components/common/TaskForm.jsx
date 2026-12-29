import api from "../../services/api";
import useList from "../../hooks/useList";
import { useAuth } from "../../context/AuthContext";
import { Form } from "./ui";
import { PRIORITY, TASK_STATUS, idOf, nameOf } from "../../utils/constants";

export default function TaskForm({ projectId, task, onDone, onCancel }) {
  const { user } = useAuth();
  // Only the project owner can list members.
  const members = useList(`/projects/${projectId}/members`);
  const before = idOf(task?.assignedTo) || "";
  if (members.loading) return <p className="text-sm text-slate-500">Loading…</p>;

  const people = [["", "Unassigned"], [idOf(user), `${nameOf(user)} (me)`], ...members.data.map((m) => [idOf(m.user), nameOf(m.user)])];
  const fields = [
    { name: "title", label: "Title", required: true },
    { name: "description", label: "Description", type: "textarea" },
    ...(members.error ? [] : [{ name: "assignedTo", label: "Assign to", options: people }]),
    { name: "status", label: "Status", options: TASK_STATUS },
    { name: "priority", label: "Priority", options: PRIORITY },
    { name: "dueDate", label: "Due date", type: "date" },
  ];

  // Assignment goes through its own route, which also sends the notification.
  const save = async ({ assignedTo, ...body }) => {
    const base = `/projects/${projectId}/tasks`;
    const res = task ? await api.patch(`${base}/${idOf(task)}`, body) : await api.post(base, body);
    if (!members.error && (assignedTo || "") !== before)
      await api.patch(`${base}/${idOf(res.data.data)}/assignee`, { assignedTo: assignedTo || null });
    await onDone();
  };

  return (
    <Form fields={fields} onSubmit={save} onCancel={onCancel} submit={task ? "Save changes" : "Create task"}
      initial={task ? { ...task, assignedTo: before } : { status: "todo", priority: "medium" }} />
  );
}
