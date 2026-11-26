
function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Dashboard", symbol: "▦" },
    { name: "Districts", symbol: "⌖" },
    { name: "Rivers", symbol: "≋" },
    { name: "Water Samples", symbol: "◉" },
    { name: "River Comparison", symbol: "⇄" },
    { name: "District Comparison", symbol: "▥" },
    { name: "Alerts", symbol: "⚠" },
    { name: "Reports", symbol: "▤" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col">
      <div className="px-6 py-7 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-cyan-400">
          HydroVeyra
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Water Intelligence Platform
        </p>
      </div>

      <div className="px-4 py-5">
        <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-left transition ${
                activePage === item.name
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="text-lg">{item.symbol}</span>
              {item.name}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-5 border-t border-slate-800">
        <p className="text-xs text-slate-400">Project Version</p>
        <p className="text-sm font-medium mt-1">MERN Edition · 1.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
