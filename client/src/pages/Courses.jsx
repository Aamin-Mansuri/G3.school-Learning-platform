import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiLayers, FiBarChart2, FiX, FiBookOpen, FiFilter } from "react-icons/fi";
import api from "../services/api.js";
import { CourseCard, LoadingState, EmptyState } from "../components/UI.jsx";

const categories = ["Web Development", "Programming Languages", "Computer Science", "Databases", "Tools"];
const difficulties = ["Beginner", "Intermediate", "Advanced"];

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const difficulty = searchParams.get("difficulty") || "";

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      if (difficulty) params.difficulty = difficulty;
      const { data } = await api.get("/courses", { params });
      setCourses(data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load courses.");
    } finally {
      setLoading(false);
    }
  }, [search, category, difficulty]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const [localSearch, setLocalSearch] = useState(search);
  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams(searchParams);
      if (localSearch) next.set("search", localSearch);
      else next.delete("search");
      setSearchParams(next, { replace: true });
    }, 400);
    return () => clearTimeout(t);
  }, [localSearch]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const clearFilters = () => {
    setLocalSearch("");
    setSearchParams({});
  };

  return (
    <div className="relative min-h-screen pb-20 pt-24 md:pt-32">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 bg-slate-50/50 dark:bg-slate-950">
        <div className="absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        
        {/* Simple Header */}
        <header className="py-12 text-center">
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-6xl">
            Explore <span className="text-brand-600">Courses.</span>
          </h1>
          <p className="mt-4 text-lg font-medium text-slate-500 dark:text-slate-400">
            Everything you need to go from zero to hero.
          </p>
        </header>

        {/* --- UNIFIED SEARCH & FILTER BAR --- */}
        <div className="mx-auto mb-16 max-w-4xl">
          <div className="group relative flex items-center gap-2 rounded-[2rem] border border-slate-200 bg-white p-2 shadow-2xl transition-all focus-within:border-brand-500/50 dark:border-slate-800 dark:bg-slate-900/80 dark:backdrop-blur-xl">
            
            {/* Search Icon & Input */}
            <div className="flex flex-1 items-center pl-4">
              <FiSearch className="text-slate-400 group-focus-within:text-brand-500" size={20} />
              <input
                type="text"
                placeholder="What do you want to learn today?"
                className="w-full border-none bg-transparent py-3 pl-3 text-sm font-bold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
            </div>

            {/* Separator Line */}
            <div className="hidden h-8 w-px bg-slate-200 dark:bg-slate-800 sm:block" />

            {/* Difficulty Dropdown Built-in */}
            <div className="hidden items-center gap-2 px-2 sm:flex">
              <FiBarChart2 className="text-slate-400" />
              <select 
                className="bg-transparent text-sm font-bold text-slate-600 outline-none cursor-pointer dark:text-slate-300"
                value={difficulty} 
                onChange={(e) => setFilter("difficulty", e.target.value)}
              >
                <option value="">All Levels</option>
                {difficulties.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Clear Button (Visible only when filtering) */}
            {(search || difficulty || category) && (
              <button 
                onClick={clearFilters}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-rose-100 hover:text-rose-600 dark:bg-slate-800"
                title="Clear filters"
              >
                <FiX />
              </button>
            )}
          </div>

          {/* Quick Categories (Under the search bar) */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setFilter("category", "")}
              className={`rounded-full px-5 py-2 text-[11px] font-black uppercase tracking-widest transition-all ${
                !category 
                ? "bg-brand-600 text-white shadow-lg shadow-brand-500/20" 
                : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter("category", c)}
                className={`rounded-full px-5 py-2 text-[11px] font-black uppercase tracking-widest transition-all ${
                  category === c 
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-500/20" 
                  : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* --- GRID AREA --- */}
        <main className="relative min-h-[400px]">
          {loading ? (
            <LoadingState label="Indexing our collection..." />
          ) : error ? (
            <EmptyState title="Sync Error" subtitle={error} />
          ) : courses.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-center">
               <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-900 text-slate-300">
                  <FiFilter size={32} />
               </div>
               <h3 className="text-xl font-bold dark:text-white">No courses found</h3>
               <p className="text-slate-500 mt-1">Try changing your keywords or filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <CourseCard key={c._id} course={c} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}