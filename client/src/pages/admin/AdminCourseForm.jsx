import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import toast from "react-hot-toast";
import { 
  FiArrowLeft, FiSave, FiX, FiInfo, FiLayers, 
  FiBarChart2, FiClock, FiCode, FiEye, FiZap, FiSettings 
} from "react-icons/fi";
import api from "../../services/api.js";
import { LoadingState, CourseCard } from "../../components/UI.jsx";

const categories = ["Web Development", "Programming Languages", "Computer Science", "Databases", "Tools"];
const difficulties = ["Beginner", "Intermediate", "Advanced"];

export default function AdminCourseForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  
  const { register, handleSubmit, reset, control, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { isPublished: true }
  });

  // Live Watch for Preview
  const watchedValues = useWatch({ control });
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const { data } = await api.get("/courses", { params: { limit: 100 } });
        const found = data.data.find((c) => c._id === id);
        if (found) reset(found);
        else toast.error("Course not found");
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load course");
      } finally {
        setLoading(false);
      }
    })();
  }, [id, isEdit, reset]);

  const onSubmit = async (formData) => {
    try {
      if (isEdit) {
        await api.put(`/courses/${id}`, formData);
        toast.success("Architecture Updated");
      } else {
        await api.post("/courses", formData);
        toast.success("New Course Deployed");
      }
      navigate("/admin/courses");
    } catch (err) {
      toast.error(err.response?.data?.message || "Deployment failed");
    }
  };

  if (loading) return <LoadingState label="Synchronizing database..." />;

  return (
    <div className="relative min-h-screen pt-24 md:pt-24">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 bg-slate-50/50 dark:bg-slate-950">
        <div className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24">
        
        {/* --- ADMIN HEADER --- */}
        <header className="mb-10 flex flex-col gap-4 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Link 
              to="/admin/courses" 
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 transition-all hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
            >
              <FiArrowLeft size={20} />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-600">
                <FiSettings /> <span>Curriculum Architect</span>
              </div>
              <h1 className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white">
                {isEdit ? "Modify" : "Deploy"} <span className="text-brand-600">Course.</span>
              </h1>
            </div>
          </div>

          {/* Status Badge */}
          <div className={`rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-widest ${watchedValues.isPublished ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>
            {watchedValues.isPublished ? "• Live on Platform" : "• Draft Mode"}
          </div>
        </header>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr,380px]">
          
          {/* --- LEFT: THE FORM (Architect) --- */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Section 1: General Info */}
            <div className="rounded-[2.5rem] border border-slate-200 bg-white/80 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-10">
              <h3 className="mb-8 flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-400">
                <FiInfo className="text-brand-600" /> General Information
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">Course Title</label>
                  <input 
                    placeholder="e.g. Advanced React Patterns" 
                    className={`w-full rounded-2xl border-none bg-slate-100 py-4 px-6 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white ${errors.title ? 'ring-rose-500' : ''}`} 
                    {...register("title", { required: "Title is required" })} 
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">Full Description</label>
                  <textarea 
                    rows={4} 
                    placeholder="Describe the learning outcomes..."
                    className={`w-full rounded-2xl border-none bg-slate-100 py-4 px-6 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white ${errors.description ? 'ring-rose-500' : ''}`}
                    {...register("description", { required: "Description is required" })} 
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Technical Specs (Bento Grid) */}
            <div className="rounded-[2.5rem] border border-slate-200 bg-white/80 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-10">
              <h3 className="mb-8 flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-400">
                <FiZap className="text-amber-500" /> Technical Specifications
              </h3>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500 flex items-center gap-2"><FiLayers /> Category</label>
                  <select className="w-full rounded-2xl border-none bg-slate-100 py-4 px-6 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white" {...register("category", { required: true })}>
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500 flex items-center gap-2"><FiBarChart2 /> Difficulty Level</label>
                  <select className="w-full rounded-2xl border-none bg-slate-100 py-4 px-6 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white" {...register("difficulty", { required: true })}>
                    {difficulties.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500 flex items-center gap-2"><FiCode /> Language</label>
                  <input className="w-full rounded-2xl border-none bg-slate-100 py-4 px-6 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white" placeholder="e.g. JavaScript" {...register("language", { required: true })} />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500 flex items-center gap-2"><FiClock /> Estimated Duration</label>
                  <input className="w-full rounded-2xl border-none bg-slate-100 py-4 px-6 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white" placeholder="e.g. 12 Hours" {...register("duration")} />
                </div>
              </div>
            </div>

            {/* --- FLOATING ACTION BAR --- */}
            <div className="sticky bottom-8 z-40 flex items-center justify-between rounded-[2rem] border border-slate-200/60 bg-white/70 p-3 shadow-2xl backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-900/70">
              <label className="flex cursor-pointer items-center gap-3 px-4">
                <div className="relative">
                  <input type="checkbox" className="sr-only peer" {...register("isPublished")} />
                  <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600 dark:bg-slate-700"></div>
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Public Status</span>
              </label>

              <div className="flex gap-2">
                <button type="button" onClick={() => navigate("/admin/courses")} className="rounded-xl px-6 py-3 text-xs font-bold text-slate-500 transition-all hover:bg-slate-100 dark:hover:bg-slate-800">
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-slate-900 px-8 py-3 text-xs font-black uppercase tracking-widest text-white transition-all active:scale-95 dark:bg-brand-600 shadow-xl shadow-brand-500/20"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {isSubmitting ? "Deploying..." : isEdit ? "Update Course" : "Deploy Course"} <FiSave />
                  </span>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                </button>
              </div>
            </div>
          </form>

          {/* --- RIGHT: LIVE PREVIEW --- */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                <FiEye /> <span>Live Preview</span>
              </div>
              
              {/* This renders your existing CourseCard with the live form state */}
              <div className="opacity-80 grayscale-[0.5] transition-all hover:grayscale-0 hover:opacity-100">
                <CourseCard course={{
                  title: watchedValues.title || "Course Title Preview",
                  description: watchedValues.description || "Enter a description to see how it looks to students...",
                  category: watchedValues.category || "Category",
                  difficulty: watchedValues.difficulty || "Beginner",
                  duration: watchedValues.duration || "Self-paced",
                  language: watchedValues.language || "??",
                  slug: "#"
                }} />
              </div>

              <div className="rounded-3xl border border-dashed border-slate-200 p-6 dark:border-slate-800">
                 <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Pro Tip</h4>
                 <p className="text-[11px] leading-relaxed text-slate-500">
                   Ensure your **Language** tag matches your curriculum (e.g., "Python") to enable the correct Playground runtime for students.
                 </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}