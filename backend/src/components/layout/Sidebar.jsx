
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: "▦" },
  { name: "Rivers", path: "/rivers", icon: "≈" },
  { name: "Water Samples", path: "/samples", icon: "◉" },
  { name: "Comparisons", path: "/comparisons", icon: "⇄" },
  { name: "Alerts", path: "/alerts", icon: "♢" },
  { name: "Reports", path: "/reports", icon: "▤" }
];

export default function Sidebar() {
  const { isAdmin } = useAuth();

  const visibleItems = isAdmin
    ? [
        ...menuItems,
        {
          name: "User Management",
          path: "/users",
          icon: "♙"
        }
      ]
    : menuItems;

  return (
    <aside className="w-full md:w-64 md:min-h-screen bg-slate-950 text-white p-4 md:p-5">

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-cyan-400">
          HydraVeyra
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          River Intelligence System
        </p>
      </div>

      <p className="text-xs text-slate-500 mb-3">
        WORKSPACE
      </p>

      <nav className="flex md:flex-col gap-2 overflow-x-auto">

        {visibleItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg whitespace-nowrap ${
                isActive
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>{item.icon}</span>
            <span className="text-sm">{item.name}</span>
          </NavLink>
        ))}

      </nav>

      <div className="mt-8 border-t border-slate-800 pt-5">
        <p className="text-sm text-cyan-400">
          ● Monitoring Workspace
        </p>
      </div>

    </aside>
  );
}
