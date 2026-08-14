import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { 
  FiCheckCircle, FiArrowLeft, FiArrowRight, FiCode, 
  FiBookOpen, FiTerminal, FiAward, FiChevronLeft 
} from "react-icons/fi";
import api from "../services/api.js";
import { LoadingState, EmptyState } from "../components/UI.jsx";

export default function Lesson() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [completing, setCompleting] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: res } = await api.get(`/lessons/${id}`);
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Lesson not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleComplete = async () => {
    setCompleting(true);
    try {
      await api.post(`/lessons/${id}/complete`);
      toast.success("Milestone Reached!");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Please log in to track progress");
      if (err.response?.status === 401) navigate("/login");
    } finally {
      setCompleting(false);
    }
  };

  if (loading) return <LoadingState label="Decrypting lesson data..." />;
  if (error) return <EmptyState title="Lesson not found" subtitle={error} />;

  const { lesson, prev, next, completed } = data;

  return (
    <div className="relative min-h-screen pb-20 pt-24 md:pt-28">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 bg-slate-50/50 dark:bg-slate-950">
        <div className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6">
        {/* Lesson Header */}
        <header className="mb-12">
          <Link 
            to={prev ? `/lessons/${prev._id}` : "/courses"} 
            className="group mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-brand-600"
          >
            <FiChevronLeft className="transition-transform group-hover:-translate-x-1" />
            Back to Curriculum
          </Link>
          
          <div className="flex items-center gap-3 mb-4">
             <span className="rounded-full bg-brand-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-brand-600">
               Chapter Module
             </span>
             {completed && (
               <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-emerald-500">
                 <FiCheckCircle /> Completed
               </span>
             )}
          </div>
          
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-6xl">
            {lesson.title}
          </h1>
        </header>

        {/* Text Content */}
        <article className="prose prose-slate dark:prose-invert mb-16 max-w-none prose-p:text-lg prose-p:leading-relaxed prose-headings:font-black prose-headings:tracking-tight">
          <p>{lesson.content}</p>
        </article>

        {/* Code Examples: "The Glass Terminal" */}
        {lesson.codeExamples?.length > 0 && (
          <div className="space-y-10 mb-16">
            <h3 className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900 dark:text-white">
              <FiCode className="text-brand-500" /> Interactive Examples
            </h3>
            {lesson.codeExamples.map((ex, i) => (
              <div key={i} className="group relative">
                <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-brand-500/10 to-violet-500/10 opacity-0 blur-xl transition-opacity group-hover:opacity-100" />
                <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-2xl dark:border-slate-800">
                  {/* Terminal Header */}
                  <div className="flex items-center justify-between border-b border-white/5 bg-white/5 px-6 py-3">
                    <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                      <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                      <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{ex.language} terminal</span>
                  </div>
                  {/* Code Body */}
                  <pre className="overflow-x-auto p-8 text-sm leading-relaxed sm:text-base">
                    <code className="font-mono text-brand-300">{ex.code}</code>
                  </pre>
                  {/* Output Bar */}
                  {ex.output && (
                    <div className="border-t border-white/5 bg-black/40 px-8 py-4">
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                        <FiTerminal /> Console Output
                      </div>
                      <div className="font-mono text-sm text-emerald-400">{ex.output}</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Practice Section: "The Knowledge Bento" */}
        {lesson.practiceQuestions?.length > 0 && (
          <div className="mb-20 rounded-[2.5rem] border border-brand-200 bg-brand-50/30 p-8 dark:border-brand-500/20 dark:bg-brand-500/5">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                <FiBookOpen />
              </div>
              <h3 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Quick Practice</h3>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {lesson.practiceQuestions.map((q, i) => (
                <li key={i} className="flex gap-3 rounded-2xl bg-white p-4 text-sm font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[10px] text-brand-600 dark:bg-brand-900">
                    {i + 1}
                  </span>
                  {q}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Navigation Action Bar */}
        <footer className="sticky bottom-8 z-40 mt-20 flex flex-col items-center justify-between gap-4 rounded-[2rem] border border-slate-200/60 bg-white/70 p-3 shadow-2xl backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-900/70 sm:flex-row">
          <div className="flex items-center gap-2">
            {prev && (
              <Link 
                to={`/lessons/${prev._id}`} 
                className="flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-slate-600 transition-all hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <FiArrowLeft /> <span className="hidden sm:inline">Prev:</span> {prev.title.slice(0, 15)}...
              </Link>
            )}
          </div>

          <button
            onClick={handleComplete}
            disabled={completing || completed}
            className={`group relative flex items-center justify-center gap-2 overflow-hidden rounded-2xl px-8 py-3 font-black uppercase tracking-widest text-white transition-all active:scale-95 ${
              completed ? "bg-emerald-500 shadow-emerald-500/20" : "bg-slate-900 dark:bg-brand-600 shadow-brand-500/20"
            }`}
          >
            {completed ? (
              <><FiCheckCircle className="animate-bounce" /> Lesson Mastery Reached</>
            ) : (
              <>
                <FiAward /> {completing ? "Saving XP..." : "Mark as Complete"}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            {next && (
              <Link 
                to={`/lessons/${next._id}`} 
                className="flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-black text-white transition-all hover:bg-brand-600 dark:bg-white dark:text-slate-900"
              >
                Next Lesson <FiArrowRight />
              </Link>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}