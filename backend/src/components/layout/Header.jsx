
import { useLocation } from "react-router-dom";

const pageNames = {
  "/dashboard": "Dashboard",
  "/rivers": "River Management",
  "/samples": "Water Sample Collection",
  "/comparisons": "River Comparisons",
  "/alerts": "Water Quality Alerts",
  "/reports": "Reports & Analytics",
};

function Header() {
  const location = useLocation();

  const currentPage =
    pageNames[location.pathname] || "HydraVeyra";

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8">

      {/* Page Title */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-800">
          {currentPage}
        </h2>

        <p className="text-xs text-slate-500 mt-1">
          River Water Quality Monitoring Platform
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-4">

        <div className="hidden sm:block text-sm text-slate-500">
          Monitoring System
        </div>

        <div className="w-10 h-10 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold">
          HV
        </div>

      </div>

    </header>
  );
}

export default Header;
