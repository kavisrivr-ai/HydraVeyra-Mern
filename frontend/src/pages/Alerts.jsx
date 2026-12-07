
function Alerts() {
  const alerts = [
    "High turbidity detected in a sample.",
    "pH level outside the configured range.",
    "Dissolved oxygen requires attention.",
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Water Quality Alerts</h1>

      <div className="space-y-4">
        {alerts.map((alert, index) => (
          <div key={index} className="bg-red-50 border border-red-200 p-5 rounded-lg">
            <p className="text-red-700 font-medium">⚠ {alert}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Alerts;
