import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHome, FiSearch, FiCode, FiArrowLeft, FiAlertTriangle } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      
      {/* Background Decor - The Signature Aura */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/10 blur-[120px]" />
      <div className="absolute inset-0 -z-20 opacity-20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-2xl">
        
        {/* Large Glitchy 404 */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-4"
        >
          <span className="text-9xl font-black tracking-tighter text-slate-200 dark:text-slate-800/50 sm:text-[12rem]">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-6xl">
              Lost in <span className="text-brand-600 italic">Space.</span>
            </h1>
          </div>
        </motion.div>

        <p className="mx-auto mt-4 max-w-md text-lg font-medium text-slate-500 dark:text-slate-400">
          The module you're looking for has been moved, renamed, or perhaps never existed in this timeline.
        </p>

        {/* The "Error Terminal" Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-12 w-full max-w-md overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/50 px-6 py-3 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Runtime_Error.log</span>
          </div>
          <div className="p-6 text-left font-mono text-sm leading-relaxed">
            <p className="text-rose-500 flex items-center gap-2">
              <FiAlertTriangle /> Error: PAGE_NOT_FOUND
            </p>
            <p className="mt-2 text-slate-400 italic">// Suggested stack trace:</p>
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              at Router.handleRequest (navigation.js:404) <br />
              at User.explore (unknown_path)
            </p>
            <p className="mt-4 text-emerald-500 font-bold tracking-widest">
              ➜ System ready for recovery_
            </p>
          </div>
        </motion.div>

        {/* Navigation Actions */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link 
            to="/" 
            className="group flex items-center gap-2 rounded-2xl bg-slate-900 px-8 py-4 font-black uppercase tracking-widest text-white shadow-xl transition-all hover:bg-brand-600 active:scale-95 dark:bg-brand-600"
          >
            <FiHome className="transition-transform group-hover:-translate-y-0.5" /> 
            Back to Base
          </Link>
          
          <Link 
            to="/courses" 
            className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 py-4 font-black uppercase tracking-widest text-slate-900 transition-all hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          >
            <FiSearch /> Browse Courses
          </Link>
        </div>

        {/* Technical Footer */}
        <p className="mt-16 text-[10px] font-black uppercase tracking-widest text-slate-400">
          E-School Routing Protocol &bull; v2.0.404
        </p>
      </div>
    </div>
  );
}