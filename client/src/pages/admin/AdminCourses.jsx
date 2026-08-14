import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import api from "../../services/api.js";
import { LoadingState, EmptyState } from "../../components/UI.jsx";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    if (!confirm(`Delete "${c.title}"? This removes all its modules and lessons too.`)) return;
    try {
      await api.delete(`/courses/${c._id}`);
      toast.success("Course deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete course");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Manage Courses</h1>
        <Link to="/admin/courses/new" className="btn-primary">
          <FiPlus className="mr-2" /> New Course
        </Link>
      </div>

      {loading && <LoadingState label="Loading courses..." />}
      {!loading && error && <EmptyState title="Couldn't load courses" subtitle={error} />}
      {!loading && !error && courses.length === 0 && (
        <EmptyState title="No courses yet" action={<Link to="/admin/courses/new" className="btn-primary mt-2">Create the first course</Link>} />
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Difficulty</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {courses.map((c) => (
                <tr key={c._id}>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{c.title}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{c.category}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{c.difficulty}</td>
                  <td className="px-4 py-3">{c.isPublished ? "✅" : "—"}</td>
                  <td className="px-4 py-3 space-x-3">
                    <Link to={`/admin/courses/${c._id}/edit`} className="inline-flex items-center text-xs font-medium text-brand-600 hover:underline">
                      <FiEdit2 className="mr-1" /> Edit
                    </Link>
                    <button onClick={() => removeCourse(c)} className="inline-flex items-center text-xs font-medium text-red-500 hover:underline">
                      <FiTrash2 className="mr-1" /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
