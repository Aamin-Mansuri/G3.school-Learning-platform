import { Link } from "react-router-dom";
import { FiClock, FiBarChart2, FiArrowRight, FiActivity, FiInbox, FiLoader } from "react-icons/fi";

/* 
  1. CourseCard: "The Tech-Glass Card"
  Features a floating language badge and a subtle hover glow.
*/
export function CourseCard({ course }) {
  const difficultyColor = {
    Beginner: "text-emerald-500 bg-emerald-500/10",
    Intermediate: "text-amber-500 bg-amber-500/10",
    Advanced: "text-rose-500 bg-rose-500/10",
  }[course.difficulty] || "text-brand-500 bg-brand-500/10";

  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-brand-500/50 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-brand-500/50"
    >
      {/* Visual Header */}
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-slate-100 dark:bg-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 to-violet-600/20 opacity-0 transition-opacity group-hover:opacity-100" />
        
        {/* Language Badge */}
        <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl font-black text-slate-900 shadow-xl transition-transform duration-500 group-hover:scale-110 dark:bg-slate-950 dark:text-white">
          {course.language?.slice(0, 2).toUpperCase()}
          <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-brand-500" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${difficultyColor}`}>
            {course.difficulty}
          </span>
          <span className="text-[11px] font-medium text-slate-400">{course.category}</span>
        </div>

        <h3 className="mb-2 text-lg font-bold leading-tight text-slate-900 transition-colors group-hover:text-brand-600 dark:text-white">
          {course.title}
        </h3>
        
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {course.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
            {course.duration && (
              <span className="flex items-center gap-1.5">
                <FiClock className="text-brand-500" /> {course.duration}
              </span>
            )}
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-900 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 dark:bg-slate-800 dark:text-white">
            <FiArrowRight />
          </div>
        </div>
      </div>
    </Link>
  );
}

/* 
  2. ProgressBar: "The Glowing Path"
  Adds a subtle glow effect to the progress tip.
*/
export function ProgressBar({ percent = 0 }) {
  const p = Math.min(100, Math.max(0, percent));
  return (
    <div className="relative">
      <div className="flex mb-2 items-center justify-between text-xs font-bold uppercase tracking-tighter">
        <span className="text-slate-500">Course Progress</span>
        <span className="text-brand-600 dark:text-brand-400">{p}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500 transition-all duration-1000 ease-out"
          style={{ width: `${p}%` }}
        >
          {/* Animated Shine Effect */}
          <div className="absolute inset-0 w-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>
    </div>
  );
}

/* 
  3. StatCard: "The Bento Stat"
  Features a soft colored glow behind the icon.
*/
export function StatCard({ label, value, icon, color = "brand" }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 transition-all hover:border-brand-500/30 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="relative z-10 flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-${color}-500/10 text-xl text-${color}-600 dark:text-${color}-400`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-500">{label}</p>
          <p className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{value}</p>
        </div>
      </div>
      {/* Decorative background flare */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-brand-500/5 blur-3xl transition-opacity group-hover:opacity-100" />
    </div>
  );
}

/* 
  4. LoadingState: "The Minimalist Loader"
*/
export function LoadingState({ label = "Syncing data..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="relative mb-4">
        <div className="h-12 w-12 rounded-full border-4 border-slate-100 dark:border-slate-800" />
        <div className="absolute inset-0 h-12 w-12 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
      <p className="text-sm font-bold uppercase tracking-widest text-slate-400 animate-pulse">{label}</p>
    </div>
  );
}

/* 
  5. EmptyState: "The Empty Canvas"
*/
export function EmptyState({ title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-slate-200 py-20 text-center dark:border-slate-800">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 text-slate-300 dark:bg-slate-900 dark:text-slate-700">
        <FiInbox size={40} />
      </div>
      <h3 className="mb-2 text-xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h3>
      {subtitle && <p className="mb-8 max-w-xs text-sm font-medium text-slate-500 dark:text-slate-400">{subtitle}</p>}
      <div className="transition-transform active:scale-95">
        {action}
      </div>
    </div>
  );
}