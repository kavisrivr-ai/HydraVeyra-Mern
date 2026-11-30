
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Rivers from "./pages/Rivers";
import WaterSamples from "./pages/WaterSamples";
import Comparisons from "./pages/Comparisons";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

function ProtectedRoute() {
  const loggedIn = localStorage.getItem("isLoggedIn");

  return loggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <Sidebar />

      <div className="flex-1 min-w-0">
        <Header />

        <main className="p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/rivers" element={<Rivers />} />
          <Route path="/samples" element={<WaterSamples />} />
          <Route path="/comparisons" element={<Comparisons />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/reports" element={<Reports />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
