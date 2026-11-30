
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod validation schema
const sampleSchema = z.object({
  riverName: z.string().trim().min(2, "River name is required"),

  location: z.string().trim().min(3, "Enter a valid sampling location"),

  sampleDate: z.string().min(1, "Sample date is required"),

  ph: z.preprocess(
    (value) => value === "" ? undefined : Number(value),
    z.number()
      .min(0, "pH cannot be below 0")
      .max(14, "pH cannot exceed 14")
  ),

  turbidity: z.preprocess(
    (value) => value === "" ? undefined : Number(value),
    z.number().min(0, "Turbidity cannot be negative")
  ),

  temperature: z.preprocess(
    (value) => value === "" ? undefined : Number(value),
    z.number()
      .min(-10, "Temperature is too low")
      .max(100, "Temperature cannot exceed 100°C")
  ),

  oxygen: z.preprocess(
    (value) => value === "" ? undefined : Number(value),
    z.number()
      .min(0, "Dissolved oxygen cannot be negative")
      .max(30, "Enter a valid oxygen level")
  ),
});

function WaterSamples() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(sampleSchema),
    defaultValues: {
      riverName: "",
      location: "",
      sampleDate: "",
      ph: "",
      turbidity: "",
      temperature: "",
      oxygen: "",
    },
  });

  const onSubmit = async (data) => {
    setSuccess(false);

    // Simulate successful form submission
    await new Promise((resolve) => setTimeout(resolve, 700));

    console.log("Water Sample Submitted:", data);

    setSuccess(true);
    reset();
  };

  const fields = [
    {
      name: "riverName",
      label: "River Name",
      type: "text",
      placeholder: "Example: Noyyal River",
    },
    {
      name: "location",
      label: "Sampling Location",
      type: "text",
      placeholder: "Example: Tiruppur",
    },
    {
      name: "sampleDate",
      label: "Sample Collection Date",
      type: "date",
    },
    {
      name: "ph",
      label: "pH Level",
      type: "number",
      placeholder: "0 - 14",
      step: "any",
    },
    {
      name: "turbidity",
      label: "Turbidity (NTU)",
      type: "number",
      placeholder: "Enter turbidity",
      step: "any",
    },
    {
      name: "temperature",
      label: "Temperature (°C)",
      type: "number",
      placeholder: "Enter temperature",
      step: "any",
    },
    {
      name: "oxygen",
      label: "Dissolved Oxygen (mg/L)",
      type: "number",
      placeholder: "Enter oxygen level",
      step: "any",
    },
  ];

  return (
    <div className="max-w-5xl">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-slate-800">
          Water Sample Collection
        </h1>

        <p className="text-slate-500 mt-2">
          Record and monitor river water quality measurements.
        </p>
      </div>

      {success && (
        <div className="mb-6 p-4 rounded-lg bg-green-100 text-green-700 border border-green-300">
          ✓ Water sample submitted successfully!
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setSuccess(false)}
        className="bg-white p-7 rounded-xl shadow-sm border border-slate-200"
        noValidate
      >
        <h2 className="text-lg font-semibold mb-6 text-slate-800">
          Sample Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {field.label} *
              </label>

              <input
                type={field.type}
                placeholder={field.placeholder}
                step={field.step}
                {...register(field.name)}
                className={`w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-cyan-400 ${
                  errors[field.name]
                    ? "border-red-500"
                    : "border-slate-300"
                }`}
              />

              {errors[field.name] && (
                <p className="text-red-500 text-xs mt-2">
                  {errors[field.name].message}
                </p>
              )}
            </div>
          ))}

        </div>

        <div className="flex justify-end mt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white px-7 py-3 rounded-lg font-semibold"
          >
            {isSubmitting ? "Submitting..." : "Submit Sample"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default WaterSamples;
