import { FiCode, FiZap, FiTarget, FiLayers, FiCpu, FiUsers, FiCheckCircle } from "react-icons/fi";

export default function About() {
  return (
    <div className="relative isolate overflow-hidden bg-white dark:bg-slate-950 pt-24 md:pt-12">
      {/* Dynamic Background Aura */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-brand-500 to-violet-600 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>

      {/* --- HERO SECTION --- */}
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <span className="inline-flex items-center space-x-2 rounded-full bg-brand-500/10 px-3 py-1 text-sm font-semibold leading-6 text-brand-600 ring-1 ring-inset ring-brand-500/20 dark:text-brand-400">
              <FiZap className="h-4 w-4" />
              <span>The Future of Learning</span>
            </span>
          </div>

          <h1 className="mt-10 text-4xl font-black tracking-tighter text-slate-900 dark:text-white sm:text-7xl">
            We Build <span className="text-brand-600">Engineers</span>,<br /> Not Just Coders.
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            E-School is a high-performance technical education platform designed to cut through the noise. 
            We provide a direct, structured path from your first "Hello World" to mastering complex software architectures.
          </p>

          <div className="mt-10 flex items-center gap-x-6">
            <button className="rounded-full bg-slate-900 px-8 py-4 text-sm font-bold text-white shadow-xl transition-all hover:scale-105 active:scale-95 dark:bg-white dark:text-slate-900">
              Explore Courses
            </button>
            <a href="#mission" className="flex items-center gap-2 text-sm font-bold leading-6 text-slate-900 dark:text-white">
              Our Vision <FiCheckCircle className="text-brand-500" />
            </a>
          </div>
        </div>

        {/* --- CODE TERMINAL VISUAL --- */}
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="rounded-3xl bg-slate-900/5 p-2 ring-1 ring-inset ring-slate-900/10 dark:bg-white/5 dark:ring-white/10">
              <div className="rounded-2xl bg-slate-950 shadow-2xl">
                {/* Mac Style Window Controls */}
                <div className="flex border-b border-white/5 bg-white/5 px-4 py-3">
                  <div className="flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                    <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="ml-4 text-[10px] font-medium uppercase tracking-widest text-slate-500">About_ESchool.js</span>
                </div>
                <div className="p-8 text-sm leading-relaxed sm:text-base">
                  <pre>
                    <code className="font-mono">
                      <span className="text-violet-400">const</span> <span className="text-blue-400">Platform</span> = {"{"} <br />
                      {"  "}name: <span className="text-emerald-400">"E-School"</span>, <br />
                      {"  "}mission: <span className="text-emerald-400">"Democratize Mastery"</span>, <br />
                      {"  "}gatekeeping: <span className="text-rose-400">false</span>, <br />
                      {"  "}dynamicContent: <span className="text-rose-400">true</span>, <br />
                      {"  "}stack: [<span className="text-amber-400">"MERN"</span>, <span className="text-amber-400">"Web3"</span>, <span className="text-amber-400">"AI"</span>], <br />
                      {"  "}status: <span className="text-emerald-400">"Scaling..."</span> <br />
                      {"}"};
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- CORE VALUES BENTO GRID --- */}
      <section id="mission" className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="mb-16">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Engineered for <span className="text-brand-600">Results.</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">A learning experience designed for the modern developer.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-rows-2">
          
          {/* Bento Card 1: Adaptive Learning */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-10 transition-all hover:border-brand-500/50 dark:border-slate-800 dark:bg-slate-900 sm:col-span-2">
            <div className="relative z-10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600">
                <FiLayers size={24} />
              </div>
              <h3 className="text-2xl font-bold tracking-tight dark:text-white">Dynamic Content Engine</h3>
              <p className="mt-4 max-w-md text-slate-500 dark:text-slate-400">
                Our platform is alive. New languages, frameworks, and modules are injected into our system daily, ensuring you never learn outdated tech.
              </p>
            </div>
            {/* Soft Glow */}
            <div className="absolute -bottom-8 -right-8 h-48 w-48 bg-brand-500/10 blur-[80px]" />
          </div>

          {/* Bento Card 2: Status Circle (Vertical) */}
          <div className="flex flex-col items-center justify-center rounded-[2.5rem] bg-brand-600 p-8 text-center text-white shadow-2xl shadow-brand-500/20 sm:row-span-2">
             <div className="mb-8 flex h-24 w-24 animate-pulse items-center justify-center rounded-full bg-white/20 ring-8 ring-white/10">
                <FiTarget size={40} />
             </div>
             <h3 className="text-4xl font-black italic tracking-tighter leading-none">
               ZERO<br />FLUFF.<br />PURE<br />CODE.
             </h3>
             <p className="mt-8 text-xs font-bold uppercase tracking-widest opacity-70">
               Mastery-Based Progression
             </p>
          </div>

          {/* Bento Card 3: Hands-on */}
          <div className="rounded-[2.5rem] border border-slate-200 bg-slate-50 p-10 transition-all hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900">
            <FiCode className="mb-4 text-3xl text-violet-500" />
            <h3 className="text-xl font-bold dark:text-white">Interactive Playgrounds</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Don't just watch. Write code directly in our built-in playground with real-time feedback.
            </p>
          </div>

          {/* Bento Card 4: Roadmap */}
          <div className="rounded-[2.5rem] border border-slate-200 bg-slate-50 p-10 transition-all hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900">
            <FiUsers className="mb-4 text-3xl text-blue-500" />
            <h3 className="text-xl font-bold dark:text-white">Community First</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Join thousands of students debugging, building, and growing together in our ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* --- FINAL CTA SECTION --- */}
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="relative overflow-hidden rounded-[3rem] bg-slate-900 px-6 py-20 dark:bg-white">
          <h2 className="text-3xl font-black tracking-tight text-white dark:text-slate-900 sm:text-5xl">
            Ready to rewrite your career?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400 dark:text-slate-600">
            Start your first course today for free. No credit card, no gatekeeping, just pure engineering.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <button className="group flex items-center gap-2 rounded-full bg-brand-600 px-10 py-5 text-xl font-black text-white transition-all hover:scale-105 hover:bg-brand-700">
              Start Learning Now <FiZap className="transition-transform group-hover:scale-125" />
            </button>
          </div>
          {/* Decorative background circle */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
        </div>
      </div>
    </div>
  );
}