import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import { idOf, listOf, message } from "../utils/constants";

// No global task route exists, so load tasks project by project (first 100 each).
export default function useAllTasks() {
  const [state, setState] = useState({ data: [], loading: true, error: "" });
  const reload = useCallback(async () => {
    try {
      const projects = listOf(await api.get("/projects"));
      const res = await Promise.all(
        projects.map((p) => api.get(`/projects/${idOf(p)}/tasks?limit=100`)),
      );
      setState({ data: res.flatMap(listOf), loading: false, error: "" });
    } catch (e) {
      setState({ data: [], loading: false, error: message(e) });
    }
  }, []);
  useEffect(() => {
    const timer = window.setTimeout(reload, 0);
    window.addEventListener("live", reload);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("live", reload);
    };
  }, [reload]);
  return { ...state, reload };
}
