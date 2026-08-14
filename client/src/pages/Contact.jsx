import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiSend, FiMail, FiMapPin, FiMessageSquare, FiUser, FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success("Message sent! We'll get back to you soon.");
    reset();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-white py-16 dark:bg-slate-950 sm:py-24">
      {/* Background Decor - Mesh Gradient */}
      <div className="absolute top-0 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:top-[-20%]">
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-violet-500/20 opacity-40" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
          
          {/* Left Side: Connection Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-6xl">
              Let’s <span className="text-brand-600">Connect.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
              Have a question about a course or interested in a partnership? 
              Our team usually responds within 24 hours.
            </p>

            <dl className="mt-10 space-y-4 text-base leading-7 text-slate-600 dark:text-slate-400">
              <div className="flex gap-x-4 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:border-brand-500/30 dark:border-slate-800 dark:bg-slate-900/50">
                <dt className="flex-none">
                  <FiMail className="h-7 w-6 text-brand-600" aria-hidden="true" />
                </dt>
                <dd>
                  <a className="font-bold text-slate-900 dark:text-white" href="mailto:hello@eschool.com">
                    hello@eschool.com
                  </a>
                </dd>
              </div>
              <div className="flex gap-x-4 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:border-brand-500/30 dark:border-slate-800 dark:bg-slate-900/50">
                <dt className="flex-none">
                  <FiMapPin className="h-7 w-6 text-brand-600" aria-hidden="true" />
                </dt>
                <dd className="font-medium text-slate-900 dark:text-white">
                  Remote First, Worldwide 🌍
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex gap-6">
              {[FiGithub, FiTwitter, FiLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="text-slate-400 transition-colors hover:text-brand-500 dark:hover:text-white">
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          {/* Right Side: Contact Form Card */}
          <div className="relative">
            {/* Decorative Glow behind the card */}
            <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-tr from-brand-500 to-violet-500 opacity-20 blur-2xl" />
            
            <form 
              onSubmit={handleSubmit(onSubmit)} 
              className="relative flex flex-col gap-y-6 rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 sm:p-10"
            >
              {/* Input Group: Name */}
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <FiUser size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Full Name"
                  {...register("name", { required: true })}
                  className="w-full rounded-2xl border-none bg-slate-100 py-4 pl-12 pr-4 text-sm font-semibold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-950"
                />
              </div>

              {/* Input Group: Email */}
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <FiMail size={18} />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  {...register("email", { required: true })}
                  className="w-full rounded-2xl border-none bg-slate-100 py-4 pl-12 pr-4 text-sm font-semibold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-950"
                />
              </div>

              {/* Input Group: Message */}
              <div className="relative">
                <div className="absolute left-4 top-4 text-slate-400">
                  <FiMessageSquare size={18} />
                </div>
                <textarea
                  rows={4}
                  placeholder="How can we help?"
                  {...register("message", { required: true })}
                  className="w-full rounded-2xl border-none bg-slate-100 py-4 pl-12 pr-4 text-sm font-semibold text-slate-900 outline-none ring-2 ring-transparent transition-all focus:bg-white focus:ring-brand-500 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-950"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-slate-900 py-4 font-bold text-white transition-all active:scale-95 dark:bg-brand-600"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isSubmitting ? "Sending..." : "Send Message"} 
                  {!isSubmitting && <FiSend className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />}
                </span>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              </button>
              
              <p className="text-center text-[10px] uppercase tracking-widest text-slate-400">
                Securely encrypted & Spam-free
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}