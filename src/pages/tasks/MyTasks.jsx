import useAllTasks from "../../hooks/useAllTasks";
import { useAuth } from "../../context/AuthContext";
import { idOf } from "../../utils/constants";
import TaskList from "../../components/common/TaskList";
import { Title } from "../../components/common/ui";

export default function MyTasks() {
  const { user } = useAuth();
  const all = useAllTasks();
  const tasks = { ...all, data: all.data.filter((t) => idOf(t.assignedTo) === idOf(user)) };
  return (<><Title>My tasks</Title><TaskList {...tasks} /></>);
}
