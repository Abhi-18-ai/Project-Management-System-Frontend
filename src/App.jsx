import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Password from "./pages/auth/Password";
import { Loader } from "./components/common/Loader";


const Dashboard = lazy(() => import("./pages/dashboard/Dashboard"));
const Projects = lazy(() => import("./pages/projects/Projects"));
const ProjectDetails = lazy(() => import("./pages/projects/ProjectDetails"));
const MyTasks = lazy(() => import("./pages/tasks/MyTasks"));
const TaskDetails = lazy(() => import("./pages/tasks/TaskDetails"));
const Team = lazy(() => import("./pages/team/Team"));
const Notifications = lazy(() => import("./pages/notifications/Notifications"));
const Profile = lazy(() => import("./pages/profile/Profile"));
const Settings = lazy(() => import("./pages/profile/Settings"));



export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader full />}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<Password />} />
          <Route path="/reset-password/:token" element={<Password />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/tasks" element={<MyTasks />} />
              <Route path="/projects/:projectId/tasks/:taskId" element={<TaskDetails />} />
              <Route path="/team" element={<Team />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
