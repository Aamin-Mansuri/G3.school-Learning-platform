import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { 
  FiUsers, FiBookOpen, FiFileText, FiCheckCircle, 
  FiActivity, FiZap, FiSettings, FiArrowRight, FiDatabase, FiTrendingUp 
} from "react-icons/fi";
import api from "../../services/api.js";
import { StatCard, LoadingState, EmptyState } from "../../components/UI.jsx";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/dashboard/admin");
        setStats(data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load admin stats");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingState label="Booting Management Terminal..." />;
  if (error) return <EmptyState title="System Link Failure" subtitle={error} />;

  return (
    <div className="relative min-h-screen pt-24 md:pt-24">
      {/* Background Decor - Tech Mesh & Aura */}
      <div className="fixed inset-0 -z-10 bg-slate-50/50 dark:bg-slate-950">
        <div className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        <div className="absolute top-0 right-0 h-[500px] w-[500px] bg-brand-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-20">
        
        {/* --- HEADER --- */}
        <header className="mb-12 pt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400">
                System Online • Live Data
              </span>
            </div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-6xl">
              Command <span className="text-brand-600 italic">Center.</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                <FiSettings />
             </div>
             <div className="pr-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Environment</p>
                <p className="text-xs font-bold dark:text-white">Production v2.0</p>
             </div>
          </div>
        </header>

        {/* --- BENTO STATS GRID --- */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard 
            label="Total Users" 
            value={stats.totalUsers} 
            icon={<FiUsers />} 
            color="brand" 
          />
          <StatCard 
            label="Courses" 
            value={stats.totalCourses} 
            icon={<FiBookOpen />} 
            color="violet" 
          />
          <StatCard 
            label="Enrollments" 
            value={stats.totalEnrollments} 
            icon={<FiZap />} 
            color="amber" 
          />
          <StatCard 
            label="Completion Rate" 
            value={`${stats.completionRate}%`} 
            icon={<FiTrendingUp />} 
            color="emerald" 
          />
        </div>

        {/* --- SECONDARY METRICS --- */}
        <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-center justify-between rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50">
             <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                   <FiFileText />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Lessons</p>
                   <p className="text-xl font-black dark:text-white">{stats.totalLessons}</p>
                </div>
             </div>
             <FiActivity className="text-brand-500 opacity-20" size={40} />
          </div>

          <div className="flex items-center justify-between rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50">
             <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                   <FiCheckCircle />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Students</p>
                   <p className="text-xl font-black dark:text-white">{stats.totalStudents}</p>
                </div>
             </div>
             <FiUsers className="text-emerald-500 opacity-20" size={40} />
          </div>

          <div className="flex items-center justify-between rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50 lg:col-span-1 md:col-span-2">
             <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
                   <FiDatabase />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Database Load</p>
                   <p className="text-xl font-black dark:text-white">Optimal</p>
                </div>
             </div>
             <div className="flex gap-1">
                {[1,2,3,4].map(i => <div key={i} className={`h-4 w-1.5 rounded-full ${i < 4 ? 'bg-emerald-500' : 'bg-slate-200'}`} />)}
             </div>
          </div>
        </div>

        {/* --- QUICK ACTION HUB --- */}
        <section>
          <h2 className="mb-6 text-xl font-black tracking-tight text-slate-900 dark:text-white">Management Hub</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            
            <Link to="/admin/users" className="group relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-10 transition-all hover:border-brand-500/50 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900">
               <div className="relative z-10">
                 <FiUsers className="mb-6 text-4xl text-brand-600" />
                 <h3 className="text-2xl font-black text-slate-900 dark:text-white">User Directory</h3>
                 <p className="mt-2 text-slate-500 dark:text-slate-400">Manage student access, roles, and profile information.</p>
                 <div className="mt-8 flex items-center gap-2 text-sm font-bold text-brand-600">
                    Enter Directory <FiArrowRight className="transition-transform group-hover:translate-x-2" />
                 </div>
               </div>
               {/* Background Icon Decor */}
               <FiUsers className="absolute -bottom-10 -right-10 text-[10rem] opacity-5 transition-transform group-hover:scale-110" />
            </Link>

            <Link to="/admin/courses" className="group relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-10 transition-all hover:border-violet-500/50 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900">
               <div className="relative z-10">
                 <FiBookOpen className="mb-6 text-4xl text-violet-600" />
                 <h3 className="text-2xl font-black text-slate-900 dark:text-white">Course Architect</h3>
                 <p className="mt-2 text-slate-500 dark:text-slate-400">Deploy new modules, modify curriculum, and update lessons.</p>
                 <div className="mt-8 flex items-center gap-2 text-sm font-bold text-violet-600">
                    Open Architect <FiArrowRight className="transition-transform group-hover:translate-x-2" />
                 </div>
               </div>
               {/* Background Icon Decor */}
               <FiBookOpen className="absolute -bottom-10 -right-10 text-[10rem] opacity-5 transition-transform group-hover:scale-110" />
            </Link>

          </div>
        </section>

        {/* Technical Footer */}
        <p className="mt-20 text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
          E-School Admin Protocol &bull; Secure Session Active
        </p>
      </div>
    </div>
  );
}