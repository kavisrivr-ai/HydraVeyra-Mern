
import { useEffect, useState } from "react";
import api from "../../services/api";

export default function WaterSampleList() {
  const [samples, setSamples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const fetchSamples = async () => {
    try {
      const response = await api.get("/samples");
      setSamples(response.data.data || []);
    } catch (error) {
      console.error("Fetch samples error:", error);
      alert(
        error.response?.data?.message ||
        "Unable to fetch samples. Check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSamples();
  }, []);

  const startEdit = (sample) => {
    setEditingId(sample._id);

    setEditForm({
      riverName: sample.riverName,
      location: sample.location,
      sampleDate: sample.sampleDate
        ? new Date(sample.sampleDate).toISOString().slice(0, 10)
        : "",
      pH: sample.pH,
      turbidity: sample.turbidity,
      temperature: sample.temperature,
      dissolvedOxygen: sample.dissolvedOxygen
    });
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const saveEdit = async (id) => {
    try {
      await api.put(`/samples/${id}`, {
        ...editForm,
        pH: Number(editForm.pH),
        turbidity: Number(editForm.turbidity),
        temperature: Number(editForm.temperature),
        dissolvedOxygen: Number(editForm.dissolvedOxygen)
      });

      setEditingId(null);
      await fetchSamples();

      alert("Sample updated successfully");
    } catch (error) {
      alert(
        error.response?.data?.message || "Update failed"
      );
    }
  };

  const deleteSample = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this sample?"
      )
    ) {
      return;
    }

    try {
      await api.delete(`/samples/${id}`);
      await fetchSamples();
      alert("Sample deleted successfully");
    } catch (error) {
      alert(
        error.response?.data?.message || "Delete failed"
      );
    }
  };

  if (loading) {
    return <p className="p-6">Loading water samples...</p>;
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Water Sample Records
          </h1>

          <p className="text-sm text-slate-500">
            Records saved in MongoDB Atlas
          </p>
        </div>

        <button
          onClick={fetchSamples}
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700"
        >
          Refresh
        </button>
      </div>

      <div className="mb-5 rounded-xl border bg-white p-5">
        <p className="text-sm text-slate-500">
          Total Water Samples
        </p>

        <p className="mt-2 text-3xl font-bold text-sky-600">
          {samples.length}
        </p>
      </div>

      {samples.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center text-slate-500">
          No water samples found. Submit your first sample to see it here.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <table className="w-full min-w-[1250px] text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">River</th>
                <th className="p-3">Location</th>
                <th className="p-3">Date</th>
                <th className="p-3">Image</th>
                <th className="p-3">pH</th>
                <th className="p-3">Turbidity</th>
                <th className="p-3">Temperature</th>
                <th className="p-3">Oxygen</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {samples.map((sample) => (
                <tr key={sample._id} className="border-t">
                  {editingId === sample._id ? (
                    <>
                      {[
                        "riverName",
                        "location",
                        "sampleDate"
                      ].map((field) => (
                        <td className="p-2" key={field}>
                          <input
                            className="w-28 rounded border p-2"
                            type={
                              field === "sampleDate"
                                ? "date"
                                : "text"
                            }
                            name={field}
                            value={editForm[field] || ""}
                            onChange={handleEditChange}
                          />
                        </td>
                      ))}

                      <td className="p-3">
                        {sample.imageUrl ? (
                          <img
                            src={sample.imageUrl}
                            alt="Water sample"
                            className="h-16 w-20 rounded-lg border object-cover"
                          />
                        ) : (
                          <span className="text-slate-400">
                            No image
                          </span>
                        )}
                      </td>

                      {[
                        "pH",
                        "turbidity",
                        "temperature",
                        "dissolvedOxygen"
                      ].map((field) => (
                        <td className="p-2" key={field}>
                          <input
                            className="w-24 rounded border p-2"
                            type="number"
                            step="any"
                            name={field}
                            value={editForm[field] ?? ""}
                            onChange={handleEditChange}
                          />
                        </td>
                      ))}

                      <td className="p-2">
                        <div className="flex gap-2">
                          <button
                            onClick={() => saveEdit(sample._id)}
                            className="rounded bg-green-600 px-3 py-2 text-white"
                          >
                            Save
                          </button>

                          <button
                            onClick={() => setEditingId(null)}
                            className="rounded bg-slate-200 px-3 py-2"
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-3">
                        {sample.riverName}
                      </td>

                      <td className="p-3">
                        {sample.location}
                      </td>

                      <td className="p-3">
                        {sample.sampleDate
                          ? new Date(
                              sample.sampleDate
                            ).toLocaleDateString()
                          : "-"}
                      </td>

                      <td className="p-3">
                        {sample.imageUrl ? (
                          <a
                            href={sample.imageUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Open uploaded image"
                          >
                            <img
                              src={sample.imageUrl}
                              alt={`${sample.riverName} water sample`}
                              className="h-16 w-20 rounded-lg border object-cover hover:opacity-80"
                            />
                          </a>
                        ) : (
                          <span className="text-slate-400">
                            No image
                          </span>
                        )}
                      </td>

                      <td className="p-3">{sample.pH}</td>
                      <td className="p-3">{sample.turbidity}</td>
                      <td className="p-3">{sample.temperature}</td>
                      <td className="p-3">
                        {sample.dissolvedOxygen}
                      </td>

                      <td className="p-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(sample)}
                            className="rounded bg-blue-100 px-3 py-2 text-blue-700"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              deleteSample(sample._id)
                            }
                            className="rounded bg-red-100 px-3 py-2 text-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
