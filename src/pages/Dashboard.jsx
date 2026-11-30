import BackendStatus from "../components/BackendStatus";
const stats = [
  { title: "Total Rivers", value: "12", color: "text-cyan-600" },
  { title: "Samples Collected", value: "248", color: "text-blue-600" },
  { title: "Water Alerts", value: "08", color: "text-red-500" },
  { title: "Monitoring Locations", value: "36", color: "text-green-600" },
];

function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        Welcome to HydraVeyra
        <BackendStatus />
      </h1>

      <p className="text-slate-500 mt-2 mb-8">
        Monitor river health and analyze water quality.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((item) => (
          <div key={item.title} className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-slate-500 text-sm">{item.title}</p>
            <h2 className={`text-3xl font-bold mt-3 ${item.color}`}>
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white p-6 rounded-xl border">
        <h2 className="font-semibold text-lg">
          River Monitoring Overview
        </h2>
        <p className="text-slate-500 mt-3">
          Track sample collection, compare river conditions,
          and identify water quality issues.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
