import { io } from "socket.io-client";
import { getAccessToken } from "../utils/Token.js";

export const createSocket = () =>
  io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", {
    withCredentials: true,
    auth: (cb) => cb({ token: getAccessToken() }), // fresh token on each reconnect
  });
