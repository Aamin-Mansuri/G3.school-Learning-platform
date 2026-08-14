import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { 
  FiBookOpen, FiCheckCircle, FiTrendingUp, FiActivity, 
  FiArrowRight, FiClock, FiCalendar, FiZap 
} from "react-icons/fi";
import api from "../services/api.js";
import { StatCard, ProgressBar, LoadingState, EmptyState } from "../components/UI.jsx";

export default function Dashboard() {
  const { user } = useSelector((s) => s.auth);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data: res } = await api.get("/dashboard");
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingState label="Syncing your progress..." />;
  if (error) return <EmptyState title="Sync Failed" subtitle={error} />;

  const { stats, enrollments, recentActivity } = data;

  return (
    <div className="relative min-h-screen bg-slate-50/50 dark:bg-slate-950 pt-20 md:pt-25">
      {/* Background Tech Mesh */}
      <div className="absolute inset-0 z-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] dark:opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Personalized Header */}
        <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-brand-500" />
              <span className="text-xs font-black uppercase tracking-widest text-brand-600 dark:text-brand-400">
                Student Terminal
              </span>
            </div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-5xl">
              Welcome back, <span className="text-brand-600">{user?.name?.split(' ')[0] || 'Explorer'}</span>.
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-bold text-slate-500">
             <span className="flex items-center gap-1"><FiCalendar /> {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
             <span className="h-4 w-px bg-slate-300 dark:bg-slate-800" />
             <span className="flex items-center gap-1"><FiZap className="text-amber-500" /> {stats.lessonsCompleted} Lessons</span>
          </div>
        </header>

        {/* Bento Stats Grid */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Enrolled" value={stats.totalCourses} icon={<FiBookOpen />} color="brand" />
          <StatCard label="Completed" value={stats.completedCourses} icon={<FiCheckCircle />} color="emerald" />
          <StatCard label="Current" value={stats.inProgressCourses} icon={<FiTrendingUp />} color="violet" />
          <StatCard label="XP Points" value={stats.lessonsCompleted * 10} icon={<FiActivity />} color="rose" />
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* Main Content: Courses Progress */}
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Active Curriculum</h2>
              <Link to="/courses" className="text-sm font-bold text-brand-600 hover:underline">Browse More</Link>
            </div>

            {enrollments.length === 0 ? (
              <EmptyState
                title="Your journey hasn't started"
                subtitle="Pick a course from our catalog to begin your engineering journey."
                action={<Link to="/courses" className="mt-4 rounded-full bg-brand-600 px-8 py-3 font-bold text-white shadow-lg">Start Learning</Link>}
              />
            ) : (
              <div className="grid gap-4">
                {enrollments.map((e) => (
                  <Link 
                    key={e._id} 
                    to={`/courses/${e.course.slug}`} 
                    className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 transition-all hover:border-brand-500/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                         <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl font-black text-slate-900 dark:bg-slate-800 dark:text-white">
                            {e.course.title.slice(0,1)}
                         </div>
                         <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{e.course.title}</h3>
                            <p className="text-xs font-medium text-slate-500">{e.course.category}</p>
                         </div>
                      </div>
                      
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Progress</p>
                          <p className="text-sm font-black text-brand-600 dark:text-brand-400">{e.progressPercent}%</p>
                        </div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 dark:bg-brand-600">
                          <FiArrowRight />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                       <ProgressBar percent={e.progressPercent} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar: Activity Log */}
          <div className="lg:col-span-4">
            <h2 className="mb-6 text-xl font-black tracking-tight text-slate-900 dark:text-white">Recent Activity</h2>
            
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50">
              {recentActivity.length === 0 ? (
                <div className="py-10 text-center">
                  <FiClock className="mx-auto mb-2 text-slate-300" size={30} />
                  <p className="text-sm font-medium text-slate-500">No logs found yet.</p>
                </div>
              ) : (
                <ul className="space-y-6">
                  {recentActivity.map((a, idx) => (
                    <li key={a._id} className="relative flex gap-4">
                      {/* Timeline Line */}
                      {idx !== recentActivity.length - 1 && (
                        <div className="absolute bottom-0 left-[11px] top-6 w-px bg-slate-200 dark:bg-slate-800" />
                      )}
                      
                      <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-600 ring-4 ring-white dark:bg-brand-900/30 dark:ring-slate-900">
                        <div className="h-2 w-2 rounded-full bg-brand-600" />
                      </div>
                      
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                          Completed {a.lesson?.title}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                          {a.course?.title}
                        </p>
                        <p className="mt-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                          {new Date(a.completedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              
              <button className="mt-8 w-full rounded-2xl bg-slate-100 py-3 text-xs font-black uppercase tracking-widest text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700">
                View Full Log
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}