
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Rivers() {
  const [rivers, setRivers] = useState([]);
  const [riverName, setRiverName] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRivers = async () => {
    try {
      setError("");
      const response = await api.get("/rivers");
      setRivers(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load rivers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRivers();
  }, []);

  const addRiver = async (e) => {
    e.preventDefault();

    try {
      await api.post("/rivers", { riverName, location });
      setRiverName("");
      setLocation("");
      await fetchRivers();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to add river");
    }
  };

  const deleteRiver = async (id) => {
    if (!window.confirm("Delete this river?")) return;

    try {
      await api.delete(`/rivers/${id}`);
      await fetchRivers();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete river");
    }
  };

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold text-slate-800">
        River Management
      </h1>

      <form
        onSubmit={addRiver}
        className="mb-6 grid gap-4 rounded-xl border bg-white p-5 md:grid-cols-3"
      >
        <input
          className="rounded-lg border p-3"
          placeholder="River Name"
          value={riverName}
          onChange={(e) => setRiverName(e.target.value)}
          required
        />

        <input
          className="rounded-lg border p-3"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <button className="rounded-lg bg-sky-600 px-5 py-3 font-semibold text-white">
          Add River
        </button>
      </form>

      {loading ? (
        <p>Loading rivers...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4">River Name</th>
                <th className="p-4">Location</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {rivers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-slate-500">
                    No rivers added yet.
                  </td>
                </tr>
              ) : (
                rivers.map((river) => (
                  <tr key={river._id} className="border-t">
                    <td className="p-4">{river.riverName}</td>
                    <td className="p-4">{river.location}</td>
                    <td className="p-4">{river.status}</td>
                    <td className="p-4">
                      <button
                        onClick={() => deleteRiver(river._id)}
                        className="rounded bg-red-100 px-3 py-2 text-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
