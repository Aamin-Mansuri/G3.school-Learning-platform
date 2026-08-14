import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import api from "../../services/api.js";
import { LoadingState } from "../../components/UI.jsx";

const categories = ["Web Development", "Programming Languages", "Computer Science", "Databases", "Tools"];
const difficulties = ["Beginner", "Intermediate", "Advanced"];

export default function AdminCourseForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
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
        toast.success("Course updated");
      } else {
        await api.post("/courses", formData);
        toast.success("Course created");
      }
      navigate("/admin/courses");
    } catch (err) {
      toast.error(err.response?.data?.message || "Save failed");
    }
  };

  if (loading) return <LoadingState label="Loading course..." />;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
        {isEdit ? "Edit Course" : "New Course"}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4 p-6">
        <div>
          <label className="mb-1 block text-sm font-medium">Title</label>
          <input className="input" {...register("title", { required: "Title is required" })} />
          {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Description</label>
          <textarea className="input" rows={4} {...register("description", { required: "Description is required" })} />
          {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select className="input" {...register("category", { required: true })}>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Difficulty</label>
            <select className="input" {...register("difficulty", { required: true })}>
              {difficulties.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Language</label>
            <input className="input" placeholder="e.g. JavaScript" {...register("language", { required: "Language is required" })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Duration</label>
            <input className="input" placeholder="e.g. 6 hours" {...register("duration")} />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" defaultChecked {...register("isPublished")} /> Published
        </label>

        <div className="flex gap-3">
          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? "Saving..." : isEdit ? "Save Changes" : "Create Course"}
          </button>
          <button type="button" onClick={() => navigate("/admin/courses")} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>

      {isEdit && (
        <p className="mt-4 text-xs text-slate-400">
          Modules and lessons for this course can be managed via the seed script or API for now
          (a dedicated module/lesson editor UI is next on the roadmap).
        </p>
      )}
    </div>
  );
}
