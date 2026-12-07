import { Waves, MapPin } from "lucide-react";

const rivers = [
  {
    name: "River A",
    district: "Tiruppur",
    readings: 28,
    status: "Warning",
  },
  {
    name: "River B",
    district: "Tiruppur",
    readings: 24,
    status: "Normal",
  },
  {
    name: "River C",
    district: "Dindigul",
    readings: 18,
    status: "Normal",
  },
  {
    name: "River D",
    district: "Madurai",
    readings: 21,
    status: "Critical",
  },
];

function RiverOverview() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            River Overview
          </h3>
          <p className="text-sm text-slate-500">
            Recently monitored rivers
          </p>
        </div>

        <Waves className="text-cyan-600" size={23} />
      </div>

      <div className="space-y-3">
        {rivers.map((river) => (
          <div
            key={river.name}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-cyan-100 p-2 text-cyan-700">
                <MapPin size={19} />
              </div>

              <div>
                <h4 className="font-semibold text-slate-800">
                  {river.name}
                </h4>
                <p className="text-xs text-slate-500">
                  {river.district} District · {river.readings} readings
                </p>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                river.status === "Normal"
                  ? "bg-green-100 text-green-700"
                  : river.status === "Warning"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {river.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RiverOverview;