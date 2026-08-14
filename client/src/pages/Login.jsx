import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiMail, FiLock, FiArrowRight, FiUserCheck, FiShield } from "react-icons/fi";
import { login } from "../store/authSlice.js";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status } = useSelector((s) => s.auth);

  const onSubmit = async (formData) => {
    const result = await dispatch(login(formData));
    if (login.fulfilled.match(result)) {
      toast.success("Welcome back, Engineer!");
      navigate("/dashboard");
    } else {
      toast.error(result.payload || "Authentication failed");
    }
  };

  return (
    <div className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-6 py-12 pt-24 md:28" >
      {/* Background Decor - Glows */}
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 -z-10 h-[250px] w-[250px] rounded-full bg-violet-500/10 blur-[100px]" />

      <div className="w-full max-w-md">
        {/* Branding Header */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-2xl dark:bg-white dark:text-slate-900">
            <FiShield size={32} />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
            Access <span className="text-brand-600 italic">Terminal.</span>
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            Log in to resume your engineering journey.
          </p>
        </div>

        {/* The Glass Card */}
        <div className="relative group">
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-tr from-brand-600 to-violet-600 opacity-20 blur-xl transition-opacity group-hover:opacity-30" />
          
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex flex-col gap-y-5 rounded-[2.5rem] border border-slate-200 bg-white/80 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-10"
          >
            {/* EMAIL INPUT */}
            <div className="relative">
              <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-400">
                Email Address
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <FiMail size={18} />
                </div>
                <input
                  type="email"
                  placeholder="name@example.com"
                  {...register("email", { required: "Email is required" })}
                  className={`w-full rounded-2xl border-none bg-slate-100 py-4 pl-12 pr-4 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white ${
                    errors.email ? "ring-red-500/50" : ""
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PASSWORD INPUT */}
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400">
                  Password
                </label>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <FiLock size={18} />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("password", { required: "Password is required" })}
                  className={`w-full rounded-2xl border-none bg-slate-100 py-4 pl-12 pr-4 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white ${
                    errors.password ? "ring-red-500/50" : ""
                  }`}
                />
              </div>
              {errors.password && (
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-slate-900 py-4 font-black uppercase tracking-widest text-white transition-all active:scale-95 disabled:opacity-70 dark:bg-brand-600"
            >
              <span className="relative z-10 flex items-center gap-2">
                {status === "loading" ? (
                  "Syncing..."
                ) : (
                  <>
                    Login <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </span>
              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            </button>
          </form>
        </div>

        {/* Footer Link */}
        <p className="mt-10 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          New to the platform?{" "}
          <Link
            to="/signup"
            className="font-black text-slate-900 transition-colors hover:text-brand-600 dark:text-white dark:hover:text-brand-400"
          >
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
}