// Match these values with your backend enums.
export const PROJECT_STATUS = ["active", "completed", "archived"];
export const TASK_STATUS = ["todo", "in_progress", "review", "completed"];
export const PRIORITY = ["low", "medium", "high", "urgent"];

export const TONE = {
  todo: "bg-slate-100 text-slate-700", in_progress: "bg-sky-100 text-sky-800",
  completed: "bg-emerald-100 text-emerald-800",
  active: "bg-indigo-100 text-indigo-800", archived: "bg-amber-100 text-amber-800",
  low: "bg-slate-100 text-slate-600", medium: "bg-sky-100 text-sky-800",
  high: "bg-orange-100 text-orange-800", urgent: "bg-rose-100 text-rose-800",
  review: "bg-amber-100 text-amber-800",
};

export const idOf = (x) => x?._id || x?.id;
export const nameOf = (u) => u?.username || u?.name || u?.email || "Unassigned";
export const label = (s = "") => s.replace(/[-_]/g, " ").replace(/^\w/, (c) => c.toUpperCase());
export const day = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "No date");
export const isOverdue = (t) => t.status !== "completed" && t.dueDate && new Date(t.dueDate) < new Date();
export const message = (e) => e.response?.data?.errors?.map((x) => x.message || x).join(". ") || e.response?.data?.message || (e.response ? "Something went wrong. Try again." : "Can't reach the server. Check your connection.");
// Accepts data: [...] or data: { items | projects | ... : [...] }
export const listOf = (res) => {
  const d = res.data?.data;
  return Array.isArray(d) ? d : Object.values(d || {}).find(Array.isArray) || [];
};
