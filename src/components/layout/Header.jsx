
function Header({ activePage = "Dashboard" }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-6 md:px-8 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          {activePage}
        </h2>
        <p className="text-sm text-slate-500">
          Water Quality Monitoring Platform
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-800">
            Administrator
          </p>
          <p className="text-xs text-slate-500">
            System Admin
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold">
          A
        </div>
      </div>
    </header>
  );
}

export default Header;
