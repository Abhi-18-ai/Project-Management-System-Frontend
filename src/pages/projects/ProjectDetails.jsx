import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import useList from "../../hooks/useList";
import TaskList from "../../components/common/TaskList";
import Members from "../../components/common/Members";
import { Title, State, Badge, Form, Modal } from "../../components/common/ui";
import { day, idOf, label, message, nameOf } from "../../utils/constants";
import { projectEditFields } from "./fields";
import TaskForm from "../../components/common/TaskForm";
import Board from "../../components/common/Board";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tasks = useList(`/projects/${id}/tasks?limit=100`);
  const activity = useList(`/projects/${id}/activity`);
  const [project, setProject] = useState(null);
  const [error, setError] = useState("");
  const [modal, setModal] = useState("");
  const load = useCallback(
    () =>
      api
        .get(`/projects/${id}`)
        .then((r) => setProject(r.data.data))
        .catch((e) => setError(message(e))),
    [id],
  );
  useEffect(() => {
    load();
  }, [load]);
  const close = () => setModal("");

  const remove = async () => {
    if (!window.confirm("Delete this project? This can't be undone.")) return;
    try {
      await api.delete(`/projects/${id}`);
      navigate("/projects");
    } catch (e) {
      window.alert(message(e));
    }
  };

  return (
    <State loading={!project && !error} error={error}>
      <Title
        action={
          <div className="flex gap-2">
            {/* <button className="btn" onClick={() => setModal("task")}>New task</button>
        <button className="btn btn-soft" onClick={() => setModal("edit")}>Edit</button>
        <button className="btn btn-danger" onClick={remove}>Delete</button> */}
            {project?.role !== "viewer" && (
              <button className="btn" onClick={() => setModal("task")}>
                New task
              </button>
            )}
            {["owner", "manager"].includes(project?.role) && (
              <button className="btn btn-soft" onClick={() => setModal("edit")}>
                Edit
              </button>
            )}
            {project?.role === "owner" && (
              <button className="btn btn-danger" onClick={remove}>
                Delete
              </button>
            )}
          </div>
        }
      >
        {project?.name}
      </Title>
      <div className="card mb-6 text-sm">
        <Badge value={project?.status} />
        <p className="my-3">{project?.description}</p>
        <p className="text-slate-500">Created {day(project?.createdAt)}</p>
      </div>
      <h2 className="mb-3 text-lg font-bold">Tasks</h2>
      <Board {...tasks} />
      <TaskList {...tasks} />
      <h2 className="mb-3 mt-8 text-lg font-bold">Team</h2>
      {project?.team ? (
        <p className="card text-sm">
          This team's members are managed on the Teams page.
        </p>
      ) : project?.role === "owner" ? (
        <Members projectId={id} canManage />
      ) : (
        <p className="card text-sm">Only the owner manages members.</p>
      )}
      <h2 className="mb-3 mt-8 text-lg font-bold">Activity</h2>
      <div className="card text-sm">
        {!activity.data.length && (
          <p className="text-slate-500">No activity yet.</p>
        )}
        {activity.data.map((a) => (
          <p key={idOf(a)} className="py-1.5">
            {nameOf(a.actor)}: {label(a.action)}{" "}
            <span className="text-slate-500">({day(a.createdAt)})</span>
          </p>
        ))}
      </div>
      {modal && (
        <Modal
          title={modal === "task" ? "New task" : "Edit project"}
          onClose={close}
        >
          {modal === "task" ? (
            <TaskForm
              projectId={id}
              onCancel={close}
              onDone={async () => {
                await tasks.reload();
                close();
              }}
            />
          ) : (
            <Form
              fields={projectEditFields}
              initial={project}
              submit="Save changes"
              onCancel={close}
              onSubmit={async (v) => {
                await api.patch(`/projects/${id}`, v);
                await load();
                close();
              }}
            />
          )}
        </Modal>
      )}
    </State>
  );
}
