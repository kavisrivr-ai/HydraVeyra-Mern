
function Reports() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-3">Reports & Analytics</h1>

      <p className="text-slate-500 mb-6">
        Review water quality trends and monitoring reports.
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white p-6 border rounded-xl">
          <h2 className="font-semibold">Water Quality Report</h2>
          <p className="text-slate-500 mt-3">
            Summary of pH, turbidity and dissolved oxygen readings.
          </p>
        </div>

        <div className="bg-white p-6 border rounded-xl">
          <h2 className="font-semibold">Historical Report</h2>
          <p className="text-slate-500 mt-3">
            View changes in water quality over different dates.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
