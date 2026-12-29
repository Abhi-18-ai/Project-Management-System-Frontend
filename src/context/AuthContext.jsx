/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import api, { refreshSession } from "../services/api";
import { setAccessToken, clearAccessToken } from "../utils/Token";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const clear = () => { clearAccessToken(); setUser(null); };

  useEffect(() => {
    window.addEventListener("auth:expired", clear);
    refreshSession()
      .then(() => api.get("/auth/me"))
      .then((res) => setUser(res.data.data))
      .catch(clear)
      .finally(() => setLoading(false));
    return () => window.removeEventListener("auth:expired", clear);
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    setAccessToken(res.data.data.accessToken);
    setUser(res.data.data.user);
  };

  const logout = async (everywhere = false) => {
    try {
      await api.post(everywhere ? "/auth/logout-all" : "/auth/logout");
    } finally {
      clear();
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
