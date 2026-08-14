import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { 
  FiCheckCircle, FiCircle, FiPlayCircle, FiAward, 
  FiBookOpen, FiBarChart2, FiClock, FiChevronRight 
} from "react-icons/fi";
import api from "../services/api.js";
import { LoadingState, EmptyState, ProgressBar } from "../components/UI.jsx";

export default function CourseDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrolling, setEnrolling] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: res } = await api.get(`/courses/${slug}`);
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Course not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [slug]);

  const handleEnroll = async () => {
    if (!user) return navigate("/login");
    setEnrolling(true);
    try {
      await api.post(`/courses/${data.course._id}/enroll`);
      toast.success("Welcome to the course!");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <LoadingState label="Preparing your curriculum..." />;
  if (error) return <EmptyState title="Course not found" subtitle={error} />;

  const { course, modules, enrollment } = data;
  const firstLesson = modules?.[0]?.lessons?.[0];

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 pt-14 md:pt-12">
      {/* --- HERO SECTION --- */}
      <div className="relative overflow-hidden bg-slate-900 pb-32 pt-16 dark:bg-black">
        {/* Abstract Background Decoration */}
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-brand-600/20 blur-[120px]" />
          <div className="absolute right-0 top-0 h-[500px] w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <nav className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-400">
                <FiBookOpen /> <span>{course.category}</span>
              </nav>
              <h1 className="text-4xl font-black tracking-tighter text-white sm:text-6xl">
                {course.title}
              </h1>
              <p className="mt-4 text-lg text-slate-400">
                {course.description}
              </p>
            </div>

            <div className="w-full lg:w-auto">
              {enrollment ? (
                <Link
                  to={firstLesson ? `/lessons/${firstLesson._id}` : "#"}
                  className="group flex items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-all hover:scale-105 active:scale-95"
                >
                  <FiPlayCircle className="text-brand-600" /> Continue Learning
                </Link>
              ) : (
                <button 
                  onClick={handleEnroll} 
                  disabled={enrolling} 
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-brand-600 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-brand-700 active:scale-95 sm:w-auto"
                >
                  {enrolling ? "Enrolling..." : "Enroll Now — Free"}
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                </button>
              )}
            </div>
          </div>

          {enrollment && (
            <div className="mt-12 max-w-lg rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <ProgressBar percent={enrollment.progressPercent} />
            </div>
          )}
        </div>
      </div>

      {/* --- CONTENT GRID --- */}
      <div className="mx-auto -mt-16 max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Main Curriculum (Timeline Style) */}
          <div className="space-y-8 lg:col-span-8">
            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Course <span className="text-brand-600">Curriculum</span>
            </h2>
            
            {modules.map((mod, idx) => (
              <div key={mod._id} className="relative pl-10">
                {/* Timeline Line */}
                {idx !== modules.length - 1 && (
                  <div className="absolute bottom-0 left-[19px] top-10 w-[2px] bg-slate-200 dark:bg-slate-800" />
                )}
                
                {/* Module Marker */}
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white ring-8 ring-slate-50 dark:bg-brand-600 dark:ring-slate-950">
                  {idx + 1}
                </div>

                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-brand-500/30 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{mod.title}</h3>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:bg-slate-800">
                      {mod.level}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {mod.lessons.map((lesson) => (
                      <li key={lesson._id}>
                        <Link
                          to={`/lessons/${lesson._id}`}
                          className="group flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        >
                          <div className="flex items-center gap-3">
                            <FiCircle className="text-slate-300 group-hover:text-brand-500" />
                            <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white">
                              {lesson.title}
                            </span>
                          </div>
                          <FiChevronRight className="translate-x-[-10px] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                    {mod.lessons.length === 0 && (
                      <li className="py-2 text-sm italic text-slate-400">Curriculum being updated...</li>
                    )}
                  </ul>
                </div>
              </div>
            ))}
            
            {modules.length === 0 && (
              <EmptyState title="Building the path..." subtitle="Modules are currently being uploaded by the instructor." />
            )}
          </div>

          {/* Sticky Sidebar Widget */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
                <h4 className="mb-6 text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">
                  Course Metadata
                </h4>
                <ul className="space-y-6">
                  <li className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                      <FiBarChart2 />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">Difficulty</p>
                      <p className="text-sm font-bold dark:text-white">{course.difficulty}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
                      <FiClock />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">Duration</p>
                      <p className="text-sm font-bold dark:text-white">{course.duration || "Self-paced"}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                      <FiAward />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">Certification</p>
                      <p className="text-sm font-bold dark:text-white">Included</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
                   <div className="flex items-center gap-2 text-xs font-bold text-green-500">
                     <FiCheckCircle /> <span>Free Certificate on Completion</span>
                   </div>
                </div>
              </div>

              {/* Unique Support Card */}
              <div className="rounded-[2rem] bg-slate-900 p-8 text-white dark:bg-brand-600">
                <h5 className="font-bold">Need Help?</h5>
                <p className="mt-2 text-sm opacity-80">Access our student Discord community for real-time support.</p>
                <button className="mt-4 w-full rounded-xl bg-white/10 py-3 text-xs font-bold transition-colors hover:bg-white/20">
                  Join Community
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}