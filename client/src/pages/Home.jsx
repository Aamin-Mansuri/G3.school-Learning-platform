import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FiCode, FiTarget, FiAward, FiArrowRight, FiPlay, 
  FiCheckCircle, FiZap, FiGithub, FiLayers, FiCpu 
} from "react-icons/fi";

const languages = ["JavaScript", "Python", "HTML", "CSS", "Java", "C++", "SQL", "React", "TypeScript", "Node.js"];

const stats = [
  { label: "Active Courses", value: "24+" },
  { label: "Hands-on Lessons", value: "850+" },
  { label: "Community", value: "12k+" },
  { label: "Code Submissions", value: "1.2M" },
];

const faqs = [
  { q: "Is E-School free?", a: "Our fundamental courses and playground are 100% free. We offer Pro tracks for advanced engineering certifications." },
  { q: "Do I need prior experience?", a: "Not at all. We have 'Level 0' paths designed specifically for total beginners." },
  { q: "Are the certificates verifiable?", a: "Yes, every certificate comes with a unique ID and a public link for your LinkedIn profile or resume." },
];

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  return (
    <div className="relative isolate bg-white dark:bg-slate-950">
      
      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden pb-20 pt-24 lg:pt-32">
        {/* Background Aura */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-[10%] top-[10%] h-[400px] w-[400px] rounded-full bg-brand-500/10 blur-[120px]" />
          <div className="absolute right-[10%] bottom-[10%] h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            
            <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
              <motion.div variants={fadeIn} className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/50 px-4 py-1.5 text-xs font-bold text-brand-700 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-400">
                <span className="flex h-2 w-2 animate-pulse rounded-full bg-brand-500" />
                New: AI-Powered Learning Path
              </motion.div>

              <motion.h1 variants={fadeIn} className="text-5xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-7xl">
                Master the Art of <br />
                <span className="bg-gradient-to-r from-brand-600 via-violet-500 to-indigo-400 bg-clip-text text-transparent">
                  Modern Coding.
                </span>
              </motion.h1>

              <motion.p variants={fadeIn} className="mt-8 text-lg leading-relaxed text-slate-600 dark:text-slate-400 lg:max-w-xl">
                The structured path to your engineering career. Learn through real projects, interactive terminals, and a community of 10,000+ developers.
              </motion.p>

              <motion.div variants={fadeIn} className="mt-10 flex flex-wrap gap-4">
                <Link to="/signup" className="group relative flex items-center gap-2 overflow-hidden rounded-2xl bg-slate-900 px-8 py-4 font-bold text-white transition-all hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100">
                  Join for Free
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/courses" className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 py-4 font-bold text-slate-900 transition-all hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white">
                  <FiPlay className="text-brand-600" /> Browse Curriculum
                </Link>
              </motion.div>

              <motion.div variants={fadeIn} className="mt-10 flex items-center gap-6">
                 <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 dark:border-slate-900 dark:bg-slate-800" />
                    ))}
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-brand-600 text-[10px] font-bold text-white dark:border-slate-900">12k+</div>
                 </div>
                 <p className="text-sm font-medium text-slate-500">Trusted by students worldwide</p>
              </motion.div>
            </motion.div>

            {/* IDE Mockup Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-brand-600 to-violet-600 opacity-20 blur-3xl" />
              <div className="relative rounded-[2rem] border border-slate-200 bg-slate-900 p-2 shadow-2xl dark:border-slate-800">
                <div className="flex items-center justify-between px-6 py-4">
                  <div className="flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-rose-500" />
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  </div>
                  <div className="rounded-lg bg-white/5 px-3 py-1 text-xs text-slate-500">terminal — bash</div>
                </div>
                <div className="p-8 font-mono text-sm leading-relaxed text-slate-300">
                  <p><span className="text-brand-400">➜</span> <span className="text-emerald-400">~/eschool</span> git commit -m "master coding"</p>
                  <p className="mt-2 text-slate-500">// Initialize your future</p>
                  <p className="mt-2"><span className="text-violet-400">class</span> <span className="text-blue-400">Developer</span> {"{"}</p>
                  <p className="pl-4">constructor() {"{"}</p>
                  <p className="pl-8 text-slate-400">this.passion = <span className="text-emerald-400">Infinity</span>;</p>
                  <p className="pl-8 text-slate-400">this.skills = [];</p>
                  <p className="pl-4">{"}"}</p>
                  <p className="mt-2 text-emerald-400 text-lg font-bold animate-pulse">_</p>
                </div>
                {/* Floating Floating Card */}
                <div className="absolute -bottom-10 -left-10 animate-bounce rounded-2xl bg-white p-4 shadow-2xl dark:bg-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white">
                      <FiAward size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-400">NEW CERTIFICATE</p>
                      <p className="text-sm font-bold dark:text-white">Fullstack Mastery</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- TECH MARQUEE --- */}
      <section className="border-y border-slate-100 bg-slate-50/50 py-10 dark:border-slate-800/50 dark:bg-slate-900/20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-8 text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
            Learn Industry Standard Stacks
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {languages.map((lang) => (
              <span key={lang} className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-600 transition-all hover:border-brand-500 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURES BENTO GRID --- */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="mb-16 text-center">
          <h2 className="text-sm font-black uppercase tracking-widest text-brand-600">The Experience</h2>
          <p className="mt-2 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Everything you need. <br /> <span className="text-slate-400">All in one terminal.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-rows-2">
          {/* Card 1 */}
          <div className="group relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-10 transition-all hover:border-brand-500/50 dark:border-slate-800 dark:bg-slate-900 md:col-span-2">
            <FiLayers className="mb-6 text-4xl text-brand-600" />
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Interactive Playgrounds</h3>
            <p className="mt-4 text-slate-500 dark:text-slate-400">
              Don't just watch videos. Write code in our integrated IDE with real-time feedback and instant debugging.
            </p>
            <div className="absolute -bottom-10 -right-10 h-40 w-40 bg-brand-500/10 blur-3xl transition-opacity group-hover:opacity-100" />
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center justify-center rounded-[2.5rem] bg-brand-600 p-10 text-center text-white md:row-span-2">
             <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 text-4xl ring-8 ring-white/10">
                <FiZap />
             </div>
             <h3 className="text-3xl font-black leading-tight uppercase italic">Fast<br />Track<br />Learning</h3>
             <p className="mt-6 text-sm font-medium opacity-80">Our curriculum is optimized for speed without sacrificing depth.</p>
          </div>

          {/* Card 3 */}
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-10 dark:border-slate-800 dark:bg-slate-900">
            <FiTarget className="mb-6 text-4xl text-emerald-500" />
            <h3 className="text-xl font-black dark:text-white">Structured Roadmap</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Clear paths from Level 0 to Senior Architect.</p>
          </div>

          {/* Card 4 */}
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-10 dark:border-slate-800 dark:bg-slate-900">
            <FiCpu className="mb-6 text-4xl text-violet-500" />
            <h3 className="text-xl font-black dark:text-white">AI Mentorship</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Get 24/7 help from our custom AI tutor.</p>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="bg-slate-900 py-24 dark:bg-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="mx-auto flex flex-col gap-y-4">
                <dt className="text-xs font-black uppercase tracking-widest text-slate-500">{stat.label}</dt>
                <dd className="text-5xl font-black tracking-tighter text-white sm:text-6xl">{stat.value}</dd>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
        <h2 className="mb-12 text-center text-4xl font-black tracking-tight text-slate-900 dark:text-white">Common Questions.</h2>
        <div className="space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all dark:border-slate-800 dark:bg-slate-900/50">
              <summary className="flex cursor-pointer items-center justify-between p-6 font-bold text-slate-900 dark:text-white">
                {f.q}
                <FiArrowRight className="transition-transform group-open:rotate-90" />
              </summary>
              <div className="px-6 pb-6 text-slate-500 dark:text-slate-400">
                <p className="text-sm leading-relaxed">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[3rem] bg-brand-600 px-6 py-24 text-center text-white shadow-2xl shadow-brand-500/20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
          <div className="relative z-10">
            <h2 className="text-4xl font-black sm:text-6xl">Ready to ship your first app?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-brand-100">
              Join 12,000+ developers building the future. Your first 50 lessons are completely free.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
               <Link to="/signup" className="rounded-full bg-white px-10 py-5 text-xl font-black text-brand-600 shadow-xl transition-transform hover:scale-105 active:scale-95">
                 Create Free Account
               </Link>
            </div>
          </div>
          {/* Bottom Glow */}
          <div className="absolute -bottom-20 left-1/2 h-40 w-full -translate-x-1/2 bg-white/20 blur-3xl" />
        </div>
      </section>
    </div>
  );
}