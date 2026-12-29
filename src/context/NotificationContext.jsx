/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { createSocket } from "../services/socket";
import { idOf, listOf } from "../utils/constants";

const Ctx = createContext();

// Mounted only inside the signed-in layout, so logout disconnects the socket.
export const NotificationProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/notifications?limit=100").then((r) => setItems(listOf(r))).catch(() => {});
    const socket = createSocket();
    socket.on("notification:new", (n) => setItems((old) => [n, ...old]));
    socket.onAny(() => window.dispatchEvent(new Event("live")));
    return () => socket.disconnect();
  }, []);

  const markRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    setItems((old) => old.map((n) => (idOf(n) === id ? { ...n, readAt: new Date().toISOString() } : n)));
  };
  const markAll = async () => {
    await api.patch("/notifications/read-all");
    setItems((old) => old.map((n) => ({ ...n, readAt: new Date().toISOString() })));
  };
  const unread = items.filter((n) => !n.readAt).length;

  return <Ctx.Provider value={{ items, unread, markRead, markAll }}>{children}</Ctx.Provider>;
};

export const useNotifications = () => useContext(Ctx);
