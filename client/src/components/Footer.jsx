import { Link } from "react-router-dom";
import { FiGithub, FiTwitter, FiLinkedin, FiYoutube, FiSend, FiCode } from "react-icons/fi";

const footerLinks = {
  platform: [
    { label: "Courses", to: "/courses" },
    { label: "Playground", to: "/playground" },
    { label: "Roadmaps", to: "/roadmaps" },
    { label: "Mentors", to: "/mentors" },
  ],
  company: [
    { label: "About Us", to: "/about" },
    { label: "Careers", to: "/careers" },
    { label: "Blog", to: "/blog" },
    { label: "Press", to: "/press" },
  ],
  support: [
    { label: "Help Center", to: "/help" },
    { label: "Terms", to: "/terms" },
    { label: "Privacy", to: "/privacy" },
    { label: "Contact", to: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-slate-200 bg-white px-6 pb-12 pt-20 dark:border-slate-800 dark:bg-slate-950">
      {/* Background Decorative Element - Unique Tech Mesh */}
      <div className="absolute inset-0 z-0 opacity-10 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] dark:opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2 text-2xl font-black tracking-tighter dark:text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-500/20">
                <FiCode size={22} />
              </div>
              ESCHOOL<span className="text-brand-500">.</span>
            </Link>
            <p className="mt-6 max-w-xs text-base leading-relaxed text-slate-600 dark:text-slate-400">
              The next generation of interactive coding education. Build real projects, master modern stacks, and join a global community.
            </p>
            <div className="mt-8 flex gap-4">
              {[FiGithub, FiTwitter, FiLinkedin, FiYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all hover:border-brand-500 hover:text-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  <Icon size={18} className="transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Platform</h3>
              <ul className="mt-6 space-y-4">
                {footerLinks.platform.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-slate-600 transition-colors hover:text-brand-500 dark:text-slate-400 dark:hover:text-brand-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Company</h3>
              <ul className="mt-6 space-y-4">
                {footerLinks.company.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-slate-600 transition-colors hover:text-brand-500 dark:text-slate-400 dark:hover:text-brand-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Legal</h3>
              <ul className="mt-6 space-y-4">
                {footerLinks.support.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-slate-600 transition-colors hover:text-brand-500 dark:text-slate-400 dark:hover:text-brand-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section - Modern Floating Box */}
          <div className="lg:col-span-3">
            <div className="relative rounded-3xl border border-slate-200 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Stay in the loop</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Get the latest course updates and dev tips.
              </p>
              <form className="mt-6">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter email"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white transition-transform active:scale-90 dark:bg-brand-600"
                  >
                    <FiSend size={16} />
                  </button>
                </div>
              </form>
              {/* Subtle Glow */}
              <div className="absolute -bottom-2 -right-2 -z-10 h-24 w-24 bg-brand-500/10 blur-2xl dark:bg-brand-500/20" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-8 dark:border-slate-800 sm:flex-row">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} ESCHOOL Inc. All rights reserved. Built with ❤️ for developers.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">System Operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}