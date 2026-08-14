import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import api from "../../services/api.js";
import { LoadingState, EmptyState } from "../../components/UI.jsx";

export default function AdminUsers() {
  const { user: currentUser } = useSelector((s) => s.auth);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get("/users", { params: search ? { search } : {} });
      setUsers(data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);

  const toggleRole = async (u) => {
    const newRole = u.role === "admin" ? "student" : "admin";
    try {
      await api.put(`/users/${u._id}/role`, { role: newRole });
      toast.success(`${u.name} is now ${newRole}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update role");
    }
  };

  const removeUser = async (u) => {
    if (!confirm(`Delete ${u.name}'s account? This cannot be undone.`)) return;
    try {
      await api.delete(`/users/${u._id}`);
      toast.success("User deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete user");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold text-slate-800 dark:text-slate-100">Manage Users</h1>

      <input
        className="input mb-6 max-w-xs"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <LoadingState label="Loading users..." />}
      {!loading && error && <EmptyState title="Couldn't load users" subtitle={error} />}
      {!loading && !error && users.length === 0 && <EmptyState title="No users found" />}

      {!loading && !error && users.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Verified</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{u.name}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{u.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        u.role === "admin"
                          ? "bg-brand-50 text-brand-600 dark:bg-slate-700"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">{(u.isEmailVerified ?? u.isVerified) ? "✅" : "—"}</td>
                  <td className="px-4 py-3 space-x-3">
                    <button
                      onClick={() => toggleRole(u)}
                      className="text-xs font-medium text-brand-600 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={u._id === currentUser?.id}
                    >
                      {u.role === "admin" ? "Make student" : "Make admin"}
                    </button>
                    <button
                      onClick={() => removeUser(u)}
                      className="text-xs font-medium text-red-500 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={u._id === currentUser?.id}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
