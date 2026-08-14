import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { 
  FiSearch, FiShield, FiTrash2, FiUser, 
  FiCheckCircle, FiXCircle, FiSettings, FiActivity, FiUsers 
} from "react-icons/fi";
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
      setError(err.response?.data?.message || "Failed to load directory");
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
      toast.success(`Access level for ${u.name} set to ${newRole.toUpperCase()}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Role escalation failed");
    }
  };

  const removeUser = async (u) => {
    if (!confirm(`Permanently terminate ${u.name}'s access? This action is irreversible.`)) return;
    try {
      await api.delete(`/users/${u._id}`);
      toast.success("Identity purged from database");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Purge failed");
    }
  };

  if (loading && users.length === 0) return <LoadingState label="Indexing Identity Directory..." />;

  return (
    <div className="relative min-h-screen pt-24 md:pt-24">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 bg-slate-50/50 dark:bg-slate-950">
        <div className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-20">
        
        {/* --- HEADER --- */}
        <header className="mb-10 flex flex-col gap-6 pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-brand-600">
              <FiSettings className="animate-spin-slow" /> <span>Access Management</span>
            </div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-6xl">
              User <span className="text-brand-600 italic">Directory.</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                <FiUsers />
             </div>
             <div className="pr-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Identities</p>
                <p className="text-sm font-bold dark:text-white">{users.length} Active</p>
             </div>
          </div>
        </header>

        {/* --- COMMAND TOOLBAR --- */}
        <div className="sticky top-24 z-30 mb-8">
           <div className="flex items-center gap-2 rounded-[2rem] border border-slate-200 bg-white/70 p-2 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-1 items-center pl-4">
                <FiSearch className="text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by name, email or UID..."
                  className="w-full border-none bg-transparent py-3 pl-3 text-sm font-bold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="pr-2">
                 <button onClick={load} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400">
                    <FiActivity size={18} />
                 </button>
              </div>
           </div>
        </div>

        {/* --- USERS TABLE --- */}
        <div className="overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900/80 backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:border-slate-800 dark:bg-slate-800/30">
                  <th className="px-8 py-5">Identity</th>
                  <th className="px-8 py-5">Security Level</th>
                  <th className="px-8 py-5">Verification</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users.map((u) => (
                  <tr key={u._id} className="group transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    {/* User Info */}
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-black text-slate-400 group-hover:bg-brand-500 group-hover:text-white transition-all dark:bg-slate-800">
                          {u.name.slice(0,1).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 dark:text-white">{u.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 lowercase tracking-widest">{u.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Role Badge */}
                    <td className="px-8 py-6">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest transition-colors ${
                        u.role === "admin" 
                          ? "bg-amber-500/10 text-amber-600" 
                          : "bg-slate-100 text-slate-500 dark:bg-slate-800"
                      }`}>
                        {u.role === "admin" && <FiShield size={12} />}
                        {u.role}
                      </span>
                    </td>

                    {/* Verification Status */}
                    <td className="px-8 py-6">
                      {(u.isEmailVerified ?? u.isVerified) ? (
                        <div className="flex items-center gap-2 text-xs font-bold text-emerald-500">
                          <FiCheckCircle /> <span>Confirmed</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 dark:text-slate-600">
                          <FiXCircle /> <span>Pending</span>
                        </div>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => toggleRole(u)}
                          disabled={u._id === currentUser?.id}
                          className="flex h-10 px-4 items-center justify-center gap-2 rounded-xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600 transition-all hover:border-brand-500 hover:text-brand-500 disabled:opacity-30 dark:border-slate-800 dark:text-slate-400"
                        >
                          {u.role === "admin" ? "Demote" : "Escalate"}
                        </button>
                        <button
                          onClick={() => removeUser(u)}
                          disabled={u._id === currentUser?.id}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition-all hover:border-rose-500 hover:text-rose-500 disabled:opacity-30 dark:border-slate-800"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {users.length === 0 && !loading && (
             <div className="py-20">
               <EmptyState title="No Identities Found" subtitle="Try refining your search query." />
             </div>
          )}
        </div>

        {/* Technical Footer */}
        <p className="mt-16 text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
          Identity Management Protocol &bull; Secure Admin Session
        </p>
      </div>
    </div>
  );
}