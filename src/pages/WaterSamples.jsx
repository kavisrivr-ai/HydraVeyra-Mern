
import { useState } from "react";
import api from "../services/api";

const initialForm = {
  riverName: "",
  location: "",
  sampleDate: "",
  pH: "",
  turbidity: "",
  temperature: "",
  dissolvedOxygen: ""
};

export default function WaterSamples() {
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await api.post("/samples", {
        ...form,
        pH: Number(form.pH),
        turbidity: Number(form.turbidity),
        temperature: Number(form.temperature),
        dissolvedOxygen: Number(form.dissolvedOxygen)
      });

      alert("Water sample saved successfully!");

      setForm(initialForm);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to save water sample"
      );
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { name: "riverName", label: "River Name", placeholder: "Example: Noyyal River", type: "text" },
    { name: "location", label: "Sampling Location", placeholder: "Example: Tiruppur", type: "text" },
    { name: "sampleDate", label: "Sample Collection Date", type: "date" },
    { name: "pH", label: "pH Level", placeholder: "0 - 14", type: "number", min: "0", max: "14", step: "0.1" },
    { name: "turbidity", label: "Turbidity (NTU)", placeholder: "Enter turbidity", type: "number", min: "0", step: "0.1" },
    { name: "temperature", label: "Temperature (°C)", placeholder: "Enter temperature", type: "number", step: "0.1" },
    { name: "dissolvedOxygen", label: "Dissolved Oxygen (mg/L)", placeholder: "Enter oxygen level", type: "number", min: "0", step: "0.1" }
  ];

  return (
    <div className="p-6">
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold text-slate-800">
          Sample Information
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="mb-2 block font-medium text-slate-700">
                  {field.label} *
                </label>

                <input
                  className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-sky-500"
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder || ""}
                  value={form[field.name]}
                  onChange={handleChange}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  required
                />
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Submit Sample"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
