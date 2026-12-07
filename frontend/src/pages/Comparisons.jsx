
function Comparisons() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-3">River Comparisons</h1>

      <p className="text-slate-500 mb-6">
        Compare water quality measurements between rivers
        and different sampling dates.
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white border rounded-xl p-6">
          <h2 className="font-semibold">River-to-River Comparison</h2>
          <p className="text-slate-500 mt-3">
            Compare pH, turbidity, temperature and dissolved oxygen
            across multiple rivers.
          </p>
        </div>

        <div className="bg-white border rounded-xl p-6">
          <h2 className="font-semibold">Date-to-Date Comparison</h2>
          <p className="text-slate-500 mt-3">
            Analyze how the same river changes between Day 1,
            Day 2 and subsequent sampling dates.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Comparisons;
