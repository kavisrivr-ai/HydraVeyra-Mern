
import {
  useCallback,
  useEffect,
  useState
} from "react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function UserManagement() {
  const { user: currentUser } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState("");

  const loadUsers = useCallback(async () => {
    try {
      setError("");

      const response = await api.get("/users");

      setUsers(response.data.users || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load users"
      );

    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const changeRole = async (id, role) => {
    try {
      setSavingId(id);
      setError("");

      await api.patch(`/users/${id}/role`, { role });

      await loadUsers();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update role"
      );

    } finally {
      setSavingId("");
    }
  };

  return (
    <section className="rounded-xl border bg-white p-6 shadow-sm">

      <h1 className="mb-2 text-2xl font-bold text-slate-900">
        User & Role Management
      </h1>

      <p className="mb-6 text-sm text-slate-500">
        Manage Admin and Member accounts.
      </p>

      {error && (
        <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full text-left text-sm">

            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Change Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((item) => (
                <tr key={item._id} className="border-t">

                  <td className="p-3">
                    {item.name}
                  </td>

                  <td className="p-3">
                    {item.email}
                  </td>

                  <td className="p-3 capitalize">
                    {item.role}
                  </td>

                  <td className="p-3">

                    <select
                      value={item.role}
                      disabled={
                        savingId === item._id ||
                        currentUser?.id === item._id
                      }
                      onChange={(e) =>
                        changeRole(item._id, e.target.value)
                      }
                      className="rounded-lg border p-2"
                    >
                      <option value="member">
                        Member
                      </option>

                      <option value="admin">
                        Admin
                      </option>

                    </select>

                  </td>
                </tr>
              ))}
            </tbody>

          </table>

          {users.length === 0 && (
            <p className="p-4 text-slate-500">
              No users found.
            </p>
          )}

        </div>
      )}

    </section>
  );
}
