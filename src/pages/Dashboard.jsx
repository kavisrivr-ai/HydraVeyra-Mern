
import BackendStatus from "../components/BackendStatus";
import TaskManager from "../components/dashboard/TaskManager";

const stats = [
  {
    title: "Total Rivers",
    value: "12",
    color: "text-cyan-600",
  },
  {
    title: "Samples Collected",
    value: "248",
    color: "text-blue-600",
  },
  {
    title: "Water Alerts",
    value: "08",
    color: "text-red-500",
  },
  {
    title: "Monitoring Locations",
    value: "36",
    color: "text-green-600",
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div>
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome to HydraVeyra
          </h1>

          <BackendStatus />
        </div>

        <p className="text-slate-500 mt-2">
          Monitor river health and analyze water quality.
        </p>
      </div>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
          >
            <p className="text-slate-500 text-sm">
              {item.title}
            </p>

            <h2
              className={`text-3xl font-bold mt-3 ${item.color}`}
            >
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* River Monitoring Overview */}
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h2 className="font-semibold text-lg text-slate-800">
          River Monitoring Overview
        </h2>

        <p className="text-slate-500 mt-3">
          Track sample collection, compare river conditions,
          and identify water quality issues.
        </p>
      </div>

      {/* Task Manager */}
      <div>
        <TaskManager />
      </div>
    </div>
  );
}

export default Dashboard;
