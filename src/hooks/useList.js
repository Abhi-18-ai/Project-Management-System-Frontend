import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import { listOf, message } from "../utils/constants";

export default function useList(url) {
  const [state, setState] = useState({ url: null, data: [], error: "" });
  const reload = useCallback(
    () =>
      api
        .get(url)
        .then((r) => setState({ url, data: listOf(r), error: "" }))
        .catch((e) => setState({ url, data: [], error: message(e) })),
    [url],
  );
  useEffect(() => {
    reload();
    window.addEventListener("live", reload);
    return () => window.removeEventListener("live", reload);
  }, [reload]);
  return { ...state, loading: state.url !== url, reload };
}
