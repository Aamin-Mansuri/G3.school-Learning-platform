import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiUsers, FiBookOpen, FiFileText, FiCheckCircle } from "react-icons/fi";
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

  if (loading) return <LoadingState label="Loading admin dashboard..." />;
  if (error) return <EmptyState title="Couldn't load stats" subtitle={error} />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold text-slate-800 dark:text-slate-100">Admin Dashboard</h1>

      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total Users" value={stats.totalUsers} icon={<FiUsers />} />
        <StatCard label="Students" value={stats.totalStudents} icon={<FiUsers />} />
        <StatCard label="Courses" value={stats.totalCourses} icon={<FiBookOpen />} />
        <StatCard label="Lessons" value={stats.totalLessons} icon={<FiFileText />} />
        <StatCard label="Enrollments" value={stats.totalEnrollments} icon={<FiCheckCircle />} />
        <StatCard label="Completion Rate" value={`${stats.completionRate}%`} icon={<FiCheckCircle />} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/admin/users" className="btn-primary">Manage Users</Link>
        <Link to="/admin/courses" className="btn-secondary">Manage Courses</Link>
      </div>
    </div>
  );
}
