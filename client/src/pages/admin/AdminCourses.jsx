import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  FiPlus, FiEdit2, FiTrash2, FiLayers, 
  FiCheckCircle, FiCircle, FiSearch, FiSettings, FiActivity 
} from "react-icons/fi";
import api from "../../services/api.js";
import { LoadingState, EmptyState } from "../../components/UI.jsx";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get("/courses", { params: { limit: 100 } });
      setCourses(data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const removeCourse = async (c) => {
    if (!confirm(`Are you sure? Deleting "${c.title}" will permanently remove all associated modules and lessons.`)) return;
    try {
      await api.delete(`/courses/${c._id}`);
      toast.success("Curriculum Purged Successfully");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete course");
    }
  }

  // Filter logic
  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <LoadingState label="Indexing management database..." />;

  return (
    <div className="relative min-h-screen pt-20 md:pt-20">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 bg-slate-50/50 dark:bg-slate-950">
        <div className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-20">
        
        {/* --- ADMIN HEADER --- */}
        <header className="mb-10 flex flex-col gap-6 pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-brand-600">
              <FiSettings className="animate-spin-slow" /> <span>Admin Console</span>
            </div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-6xl">
              Manage <span className="text-brand-600">Courses.</span>
            </h1>
          </div>
          
          <Link to="/admin/courses/new" className="group flex items-center gap-2 rounded-2xl bg-slate-900 px-8 py-4 font-black uppercase tracking-widest text-white shadow-xl transition-all hover:bg-brand-600 active:scale-95 dark:bg-brand-600">
            <FiPlus className="transition-transform group-hover:rotate-90" /> Create New Course
          </Link>
        </header>

        {/* --- ADMIN BENTO STATS --- */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Catalog</p>
            <p className="mt-1 text-3xl font-black text-slate-900 dark:text-white">{courses.length} <span className="text-sm font-medium text-slate-400">Units</span></p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Published</p>
            <p className="mt-1 text-3xl font-black text-emerald-500">{courses.filter(c => c.isPublished).length}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Drafts</p>
            <p className="mt-1 text-3xl font-black text-amber-500">{courses.filter(c => !c.isPublished).length}</p>
          </div>
        </div>

        {/* --- SEARCH & TOOLBAR --- */}
        <div className="mb-6 flex items-center gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by title or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white/50 py-3 pl-12 pr-4 text-sm font-bold outline-none ring-brand-500/20 transition-all focus:border-brand-500 focus:ring-4 dark:border-slate-800 dark:bg-slate-900/50"
            />
          </div>
          <button onClick={load} className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" title="Refresh List">
             <FiActivity />
          </button>
        </div>

        {/* --- MANAGEMENT TABLE --- */}
        <div className="overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900/80 backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:border-slate-800 dark:bg-slate-800/30">
                  <th className="px-8 py-5">Architecture</th>
                  <th className="px-8 py-5">Specs</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredCourses.map((c) => (
                  <tr key={c._id} className="group transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-black text-slate-400 group-hover:bg-brand-500 group-hover:text-white transition-all dark:bg-slate-800">
                          {c.title.slice(0,1)}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 dark:text-white">{c.title}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{c.language}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 font-bold text-slate-600 dark:text-slate-300">
                          <FiLayers size={12} className="text-brand-500" /> {c.category}
                        </span>
                        <span className="text-xs font-medium text-slate-400">{c.difficulty}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      {c.isPublished ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-emerald-600">
                          <FiCheckCircle /> Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:bg-slate-800">
                          <FiCircle /> Draft
                        </span>
                      )}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <Link 
                          to={`/admin/courses/${c._id}/edit`} 
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all hover:border-brand-500 hover:text-brand-500 dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
                        >
                          <FiEdit2 size={16} />
                        </Link>
                        <button 
                          onClick={() => removeCourse(c)}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all hover:border-rose-500 hover:text-rose-500 dark:border-slate-800 dark:text-slate-400"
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
          {filteredCourses.length === 0 && (
            <div className="py-20">
              <EmptyState title="No courses found" subtitle="No results match your current search query." />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}