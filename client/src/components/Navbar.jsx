import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
// FiShield आइकॉन इम्पोर्ट किया गया है
import { FiMenu, FiX, FiCode, FiSun, FiMoon, FiUser, FiLogOut, FiArrowRight, FiShield } from "react-icons/fi";
import { logout } from "../store/authSlice.js";
import { useTheme } from "../context/ThemeContext.jsx";

const navLinks = [
  { to: "/courses", label: "Courses" },
  { to: "/playground", label: "Playground" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setOpen(false);
  };

  return (
    <div className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "pt-2" : "pt-4"}`}>
      <header 
        className={`mx-auto transition-all duration-500 ease-in-out
          ${scrolled 
            ? "max-w-[90%] md:max-w-4xl rounded-2xl border-slate-200/50 bg-white/70 shadow-2xl dark:border-slate-700/50 dark:bg-slate-900/70" 
            : "max-w-[95%] md:max-w-6xl rounded-3xl border-transparent bg-transparent"
          } 
          border px-4 py-2 backdrop-blur-xl`}
      >
        <nav className="flex items-center justify-between">
          {/* Logo Section */}
          <Link to="/" className="group flex items-center gap-2">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg shadow-brand-500/20">
              <FiCode size={20} className="relative z-10" />
              <div className="absolute inset-0 translate-y-10 bg-brand-500 transition-transform duration-300 group-hover:translate-y-0" />
            </div>
            <span className="hidden text-lg font-black tracking-tighter sm:block dark:text-white">
              ESCHOOL<span className="text-brand-500">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 rounded-full border border-slate-200/50 bg-slate-100/50 p-1 dark:border-slate-700/50 dark:bg-slate-800/50 md:flex">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative px-5 py-2 text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{l.label}</span>
                    {isActive && (
                      <div className="absolute inset-0 rounded-full bg-brand-600 shadow-lg shadow-brand-500/40" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {user ? (
              <div className="flex items-center gap-1 rounded-full bg-slate-900 p-1 dark:bg-brand-500 shadow-lg">
                
                {/* --- ADMIN BUTTON LOGIC (Desktop) --- */}
                {user.role === "admin" && (
                  <Link 
                    to="/admin" 
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white transition-transform hover:scale-110 shadow-sm"
                    title="Admin Panel"
                  >
                    <FiShield size={16} />
                  </Link>
                )}

                <Link 
                  to="/dashboard" 
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-900 transition-transform hover:scale-110"
                  title="Dashboard"
                >
                  <FiUser size={16} />
                </Link>
                
                <button 
                  onClick={handleLogout}
                  className="px-2 text-white transition-opacity hover:opacity-70"
                  title="Logout"
                >
                  <FiLogOut size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-4 text-sm font-bold text-slate-700 hover:text-brand-600 dark:text-slate-300">
                  Log in
                </Link>
                <Link 
                  to="/signup" 
                  className="group relative hidden overflow-hidden rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition-all hover:pr-10 dark:bg-white dark:text-slate-900 sm:block"
                >
                  <span className="relative z-10">Sign Up</span>
                  <FiArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 transition-all group-hover:opacity-100" />
                </Link>
              </div>
            )}

            {/* Mobile Menu Trigger */}
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white md:hidden dark:border-slate-700 dark:bg-slate-900 shadow-sm"
              onClick={() => setOpen(!open)}
            >
              {open ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[-1] flex flex-col items-center justify-center bg-white/95 backdrop-blur-2xl transition-all duration-500 dark:bg-slate-950/95 
          ${open ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        <div className="flex flex-col items-center gap-8 text-center">
          {navLinks.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white transition-colors hover:text-brand-600"
            >
              {l.label}
            </Link>
          ))}
          
          <div className="mt-8 flex flex-col items-center gap-5">
             {user ? (
               <>
                 {/* --- ADMIN LINK LOGIC (Mobile) --- */}
                 {user.role === "admin" && (
                   <Link 
                     to="/admin" 
                     onClick={() => setOpen(false)} 
                     className="text-2xl font-bold text-amber-500 border-b-2 border-amber-500 pb-1"
                   >
                     Admin Panel
                   </Link>
                 )}
                 
                 <Link to="/dashboard" onClick={() => setOpen(false)} className="text-xl font-bold dark:text-white">
                   Dashboard
                 </Link>
                 <button onClick={handleLogout} className="text-xl font-bold text-red-500">
                   Sign Out
                 </button>
               </>
             ) : (
               <div className="flex flex-col gap-4">
                 <Link to="/login" onClick={() => setOpen(false)} className="text-xl font-bold dark:text-white">Login</Link>
                 <Link to="/signup" onClick={() => setOpen(false)} className="rounded-full bg-brand-600 px-10 py-4 text-xl font-bold text-white shadow-xl">
                   Join Now
                 </Link>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}