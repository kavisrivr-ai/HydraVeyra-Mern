const readings = [
  {
    river: "River A",
    district: "Tiruppur",
    date: "26 Nov 2026",
    ph: 7.2,
    turbidity: 3.5,
    oxygen: 6.8,
  },
  {
    river: "River B",
    district: "Tiruppur",
    date: "26 Nov 2026",
    ph: 7.4,
    turbidity: 2.8,
    oxygen: 7.1,
  },
  {
    river: "River C",
    district: "Dindigul",
    date: "25 Nov 2026",
    ph: 6.9,
    turbidity: 4.2,
    oxygen: 6.2,
  },
];

function RecentReadings() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-800">
          Recent Water Readings
        </h3>
        <p className="text-sm text-slate-500">
          Latest recorded sample measurements
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">River</th>
              <th className="px-5 py-3">District</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">pH</th>
              <th className="px-5 py-3">Turbidity</th>
              <th className="px-5 py-3">DO</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {readings.map((item, index) => (
              <tr key={index} className="hover:bg-slate-50">
                <td className="px-5 py-4 font-semibold text-slate-800">
                  {item.river}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {item.district}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {item.date}
                </td>
                <td className="px-5 py-4">{item.ph}</td>
                <td className="px-5 py-4">{item.turbidity} NTU</td>
                <td className="px-5 py-4">{item.oxygen} mg/L</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentReadings;