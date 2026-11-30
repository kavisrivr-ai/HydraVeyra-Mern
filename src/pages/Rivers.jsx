
function Rivers() {
  const rivers = [
    { name: "Noyyal River", location: "Tiruppur", status: "Monitoring" },
    { name: "Bhavani River", location: "Erode", status: "Monitoring" },
    { name: "Amaravathi River", location: "Karur", status: "Monitoring" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">River Management</h1>

      <div className="bg-white rounded-xl border overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">River Name</th>
              <th className="p-4">Location</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {rivers.map((river) => (
              <tr key={river.name} className="border-t">
                <td className="p-4">{river.name}</td>
                <td className="p-4">{river.location}</td>
                <td className="p-4 text-green-600">{river.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Rivers;
