
import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: "▦" },
  { name: "Rivers", path: "/rivers", icon: "≈" },
  { name: "Water Samples", path: "/samples", icon: "◉" },
  { name: "Comparisons", path: "/comparisons", icon: "⇄" },
  { name: "Alerts", path: "/alerts", icon: "♢" },
  { name: "Reports", path: "/reports", icon: "▤" },
];

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <aside className="w-full md:w-64 md:min-h-screen bg-slate-950 text-white p-4 md:p-5 flex flex-col">

      {/* Logo */}
      <div className="mb-6 md:mb-10">
        <h1 className="text-2xl font-bold text-cyan-400">
          HydraVeyra
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          River Intelligence System
        </p>
      </div>

      {/* Navigation */}
      <p className="text-xs text-slate-500 mb-3">
        WORKSPACE
      </p>

      <nav className="flex md:flex-col gap-2 overflow-x-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg whitespace-nowrap transition ${
                isActive
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-sm">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="hidden md:block mt-auto border-t border-slate-800 pt-5">

        <p className="text-xs text-slate-500">
          SYSTEM STATUS
        </p>

        <p className="text-sm text-cyan-400 mt-3">
          ● Monitoring Workspace
        </p>

        <button
          onClick={handleLogout}
          className="w-full mt-6 flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-slate-800 transition"
        >
          <span>↪</span>
          <span className="text-sm">Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
