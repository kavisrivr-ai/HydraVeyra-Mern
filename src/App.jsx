
import { useState } from "react";
import Sidebar from "./components/layout/Sidebar.jsx";
import Header from "./components/layout/Header.jsx";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        <Header activePage={activePage} />

        <div className="p-6 md:p-8">

          {activePage === "Dashboard" ? (
            <>
              {/* Welcome Section */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">
                  Welcome to HydroVeyra
                </h1>
                <p className="mt-2 text-slate-500">
                  Water Quality Monitoring and Comparative Intelligence Platform
                </p>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {[
                  { title: "Total Districts", value: "05", symbol: "⌖" },
                  { title: "Total Rivers", value: "12", symbol: "≋" },
                  { title: "Water Samples", value: "248", symbol: "◉" },
                  { title: "Critical Alerts", value: "08", symbol: "⚠" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-500">
                        {item.title}
                      </p>
                      <span className="text-2xl text-cyan-600">
                        {item.symbol}
                      </span>
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-slate-800">
                      {item.value}
                    </h2>
                  </div>
                ))}

              </div>

              {/* River Overview */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      River Quality Overview
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Sample overview using demonstration data
                    </p>
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    Demo Data
                  </span>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b text-slate-500">
                        <th className="px-4 py-3">River</th>
                        <th className="px-4 py-3">District</th>
                        <th className="px-4 py-3">pH</th>
                        <th className="px-4 py-3">Turbidity</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {[
                        ["Noyyal River", "Coimbatore", "7.2", "4 NTU", "Normal"],
                        ["Amaravathi River", "Tiruppur", "6.8", "8 NTU", "Warning"],
                        ["Bhavani River", "Erode", "7.5", "3 NTU", "Normal"],
                        ["Cauvery River", "Karur", "8.1", "12 NTU", "Critical"],
                      ].map((river) => (
                        <tr
                          key={river[0]}
                          className="border-b last:border-0 hover:bg-slate-50"
                        >
                          <td className="px-4 py-4 font-medium text-slate-800">
                            {river[0]}
                          </td>
                          <td className="px-4 py-4 text-slate-600">
                            {river[1]}
                          </td>
                          <td className="px-4 py-4 text-slate-600">
                            {river[2]}
                          </td>
                          <td className="px-4 py-4 text-slate-600">
                            {river[3]}
                          </td>
                          <td className="px-4 py-4">
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              river[4] === "Normal"
                                ? "bg-green-100 text-green-700"
                                : river[4] === "Warning"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                            }`}>
                              {river[4]}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bottom Information */}
              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h2 className="font-bold text-slate-800">
                    Monitoring Activity
                  </h2>
                  <p className="mt-3 text-sm text-slate-500">
                    Historical water sample monitoring will be available here.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h2 className="font-bold text-slate-800">
                    Water Quality Insights
                  </h2>
                  <p className="mt-3 text-sm text-slate-500">
                    River comparisons and water quality analysis will be available here.
                  </p>
                </div>

              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-800">
                {activePage}
              </h2>
              <p className="mt-2 text-slate-500">
                This module will be developed next.
              </p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;

