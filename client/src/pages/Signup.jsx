import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiUser, FiMail, FiLock, FiArrowRight, FiUserPlus, FiShield } from "react-icons/fi";
import { signup } from "../store/authSlice.js";

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status } = useSelector((state) => state.auth);

  const onSubmit = async (formData) => {
    const result = await dispatch(signup(formData));

    if (signup.fulfilled.match(result)) {
      toast.success("Account created successfully! Please login.");
      navigate("/login");
    } else {
      toast.error(result.payload || "Signup failed");
    }
  };

  return (
    <div className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 py-12 pt-24 md:pt-24">
      
      {/* Background Decor - Mesh & Aura */}
      <div className="absolute left-1/2 top-0 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 -z-10 h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-[100px]" />

      <div className="w-full max-w-md">
        
        {/* Branding Header */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-2xl dark:bg-white dark:text-slate-900">
            <FiUserPlus size={32} />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
            Join the <span className="text-brand-600 italic">Academy.</span>
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            Start learning to code for free today.
          </p>
        </div>

        {/* Signup Glass Card */}
        <div className="relative group">
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-tr from-brand-600 to-violet-600 opacity-20 blur-xl transition-opacity group-hover:opacity-30" />
          
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex flex-col gap-y-5 rounded-[2.5rem] border border-slate-200 bg-white/80 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-10"
          >
            
            {/* FULL NAME INPUT */}
            <div className="relative">
              <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-400">
                Full Name
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <FiUser size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Enter your name"
                  {...register("name", { required: "Name is required" })}
                  className={`w-full rounded-2xl border-none bg-slate-100 py-4 pl-12 pr-4 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white ${
                    errors.name ? "ring-red-500/50" : ""
                  }`}
                />
              </div>
              {errors.name && (
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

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
                  placeholder="you@example.com"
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
              <label className="mb-2 block text-xs font-black uppercase tracking-widest text-slate-400">
                Security Password
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <FiLock size={18} />
                </div>
                <input
                  type="password"
                  placeholder="At least 6 characters"
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "Minimum 6 characters required" },
                  })}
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

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-slate-900 py-4 font-black uppercase tracking-widest text-white transition-all active:scale-95 disabled:opacity-70 dark:bg-brand-600"
            >
              <span className="relative z-10 flex items-center gap-2">
                {status === "loading" ? "Initializing..." : "Create Account"} 
                {!status === "loading" && <FiArrowRight className="transition-transform group-hover:translate-x-1" />}
              </span>
              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            </button>
          </form>
        </div>

        {/* Footer Link */}
        <p className="mt-10 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          Already a student?{" "}
          <Link
            to="/login"
            className="font-black text-slate-900 transition-colors hover:text-brand-600 dark:text-white dark:hover:text-brand-400"
          >
            Log in here
          </Link>
        </p>

        {/* Security Notice */}
        <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
          <FiShield className="text-brand-500" /> Secure Encryption Active
        </div>
      </div>
    </div>
  );
}