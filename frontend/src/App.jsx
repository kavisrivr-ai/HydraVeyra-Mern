
import {
  Routes,
  Route,
  Navigate,
  Outlet,
  useNavigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Rivers from "./pages/Rivers";
import WaterSamples from "./pages/WaterSamples";
import Comparisons from "./pages/Comparisons";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import UserManagement from "./pages/UserManagement";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import {
  AuthProvider,
  useAuth
} from "./context/AuthContext";

import api from "./services/api";

// CHECK LOGIN
function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="p-5">Checking authentication...</p>;
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

// ADMIN ACCESS
function AdminRoute() {
  const { user } = useAuth();

  return user?.role === "admin"
    ? <Outlet />
    : <Navigate to="/dashboard" replace />;
}

// MAIN LAYOUT
function MainLayout() {
  const navigate = useNavigate();

  const { user, setUser } = useAuth();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setUser(null);
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 md:flex">

      <Sidebar />

      <div className="min-w-0 flex-1">

        <Header />

        <div className="flex justify-end items-center gap-4 px-4 pt-3 sm:px-6">

          <span className="text-sm text-slate-600">
            {user?.name} ·
            <strong className="capitalize">
              {" "}{user?.role}
            </strong>
          </span>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 text-white"
          >
            Logout
          </button>

        </div>

        <main className="p-4 sm:p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>

        <Route element={<MainLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/rivers"
            element={<Rivers />}
          />

          <Route
            path="/samples"
            element={<WaterSamples />}
          />

          <Route
            path="/comparisons"
            element={<Comparisons />}
          />

          <Route
            path="/alerts"
            element={<Alerts />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route element={<AdminRoute />}>
            <Route
              path="/users"
              element={<UserManagement />}
            />
          </Route>

        </Route>
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
