import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { NotificationProvider, useNotifications } from "../../context/NotificationContext";

const LINKS = [["dashboard", "Dashboard"], ["projects", "Projects"], ["tasks", "My tasks"], ["team", "Teams"],
  ["notifications", "Notifications"], ["profile", "Profile"], ["settings", "Settings"]];

const Shell = () => {
  const { user, logout } = useAuth();
  const { unread } = useNotifications();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-indigo-950 text-indigo-100 md:sticky md:top-0 md:flex md:h-screen md:w-60 md:flex-col">
        <div className="flex items-center justify-between p-5">
          <span className="text-lg font-extrabold text-white">Project Manager</span>
          <button className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        </div>
        <nav className={`${open ? "block" : "hidden"} space-y-1 px-3 pb-4 md:block md:flex-1`}>
          {LINKS.map(([to, text]) => (
            <NavLink key={to} to={`/${to}`} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex justify-between rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-indigo-500 text-white" : "hover:bg-white/10"}`}>
              {text}
              {to === "notifications" && unread > 0 && <span className="rounded-full bg-amber-400 px-2 text-xs font-bold text-indigo-950">{unread}</span>}
            </NavLink>
          ))}
          <button onClick={() => logout()} className="w-full rounded-lg px-3 py-2 text-left text-sm text-rose-300 hover:bg-white/10">Logout</button>
        </nav>
        <p className="hidden truncate border-t border-white/10 p-4 text-xs md:block">{user?.email}</p>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8"><div className="mx-auto max-w-6xl"><Outlet /></div></main>
    </div>
  );
};

export default function AppLayout() {
  return <NotificationProvider><Shell /></NotificationProvider>;
}
