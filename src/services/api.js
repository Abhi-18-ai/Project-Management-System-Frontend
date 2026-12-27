import axios from "axios";
import { getAccessToken, setAccessToken, clearAccessToken } from "../utils/Token.js";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1",
  withCredentials: true,
});

let refreshing = null;
// One shared refresh call, so rotating refresh tokens are never reused.
export const refreshSession = () => {
  refreshing ??= api
    .post("/auth/refresh")
    .then((res) => {
      setAccessToken(res.data.data.accessToken);
      return res.data.data.accessToken;
    })
    .finally(() => (refreshing = null));
  return refreshing;
};

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const NO_RETRY = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/forgot-password", "/auth/reset-password"];

api.interceptors.response.use(undefined, async (error) => {
  const req = error.config;
  const skip = NO_RETRY.some((path) => req?.url?.startsWith(path));
  if (error.response?.status !== 401 || req._retry || skip) return Promise.reject(error);
  req._retry = true;
  try {
    await refreshSession();
  } catch (e) {
    clearAccessToken();
    window.dispatchEvent(new Event("auth:expired"));
    return Promise.reject(e);
  }
  return api(req);
});

export default api;
