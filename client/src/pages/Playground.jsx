import { useState, useRef, useCallback } from "react";
import Editor from "@monaco-editor/react";
import { 
  FiPlay, FiRotateCcw, FiTrash2, FiMonitor, 
  FiCode, FiZap, FiHash, FiExternalLink, FiCpu 
} from "react-icons/fi";

const DEFAULT_HTML = `<h1>Hello, E-School!</h1>\n<p>Edit the HTML, CSS, and JS panels, then hit Run.</p>\n<button id="btn">Click me</button>`;
const DEFAULT_CSS = `body { \n  font-family: 'Inter', sans-serif; \n  padding: 2rem; \n  background: #f8fafc;\n}\nh1 { color: #4f46e5; font-weight: 800; letter-spacing: -0.025em; }\nbutton { \n  padding: 0.75rem 1.5rem; \n  border-radius: 12px; \n  border: none; \n  background: #4f46e5; \n  color: white; \n  font-weight: 700;\n  cursor: pointer; \n  box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.3);\n}`;
const DEFAULT_JS = `document.getElementById("btn").addEventListener("click", () => {\n  alert("Logic Executed! 🚀");\n});`;

const TABS = [
  { key: "html", label: "HTML", language: "html", icon: <FiCode /> },
  { key: "css", label: "CSS", language: "css", icon: <FiHash /> },
  { key: "js", label: "JavaScript", language: "javascript", icon: <FiZap /> },
];

export default function Playground() {
  const [code, setCode] = useState({ html: DEFAULT_HTML, css: DEFAULT_CSS, js: DEFAULT_JS });
  const [activeTab, setActiveTab] = useState("html");
  const [srcDoc, setSrcDoc] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const iframeRef = useRef(null);

  const run = useCallback(() => {
    setIsRunning(true);
    const doc = `
      <!doctype html>
      <html>
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com">
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap" rel="stylesheet">
          <style>${code.css}</style>
        </head>
        <body>
          ${code.html}
          <script>${code.js}<\/script>
        </body>
      </html>`;
    
    // Simulate a "compiling" feel
    setTimeout(() => {
      setSrcDoc(doc);
      setIsRunning(false);
    }, 400);
  }, [code]);

  const reset = () => {
    setCode({ html: DEFAULT_HTML, css: DEFAULT_CSS, js: DEFAULT_JS });
    setSrcDoc("");
  };

  const clear = () => setCode((c) => ({ ...c, [activeTab]: "" }));

  return (
    <div className="relative min-h-screen pt-24 md:pt-28">
      {/* Background Tech Mesh */}
      <div className="fixed inset-0 -z-10 bg-slate-50/50 dark:bg-slate-950">
        <div className="absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* --- HEADER TOOLBAR --- */}
        <header className="mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-brand-500 text-white">
                <FiCpu size={14} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-600">v2.0 Web Runtime</span>
            </div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
              Sandbox <span className="text-brand-600">Engine.</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <button 
              onClick={run} 
              className="group flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-brand-600 active:scale-95 dark:bg-brand-600 dark:hover:bg-brand-700"
            >
              <FiPlay className={isRunning ? "animate-ping" : "group-hover:scale-125 transition-transform"} /> 
              {isRunning ? "Compiling..." : "Run Code"}
            </button>
            <button onClick={clear} className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" title="Clear Tab">
              <FiTrash2 />
            </button>
            <button onClick={reset} className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" title="Reset Boilerplate">
              <FiRotateCcw />
            </button>
          </div>
        </header>

        {/* --- EDITOR & PREVIEW GRID --- */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          
          {/* EDITOR SIDE */}
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex border-b border-slate-100 bg-slate-50/50 p-2 dark:border-slate-800 dark:bg-slate-800/50">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-black uppercase tracking-widest transition-all ${
                    activeTab === t.key
                      ? "bg-white text-brand-600 shadow-sm dark:bg-slate-900 dark:text-brand-400"
                      : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  }`}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>
            <div className="py-2">
              <Editor
                height="450px"
                language={TABS.find((t) => t.key === activeTab).language}
                value={code[activeTab]}
                onChange={(val) => setCode((c) => ({ ...c, [activeTab]: val || "" }))}
                theme="vs-dark"
                options={{ 
                  minimap: { enabled: false }, 
                  fontSize: 15, 
                  fontFamily: 'JetBrains Mono, Menlo, monospace',
                  padding: { top: 20 },
                  smoothScrolling: true,
                  cursorSmoothCaretAnimation: true
                }}
              />
            </div>
          </div>

          {/* PREVIEW SIDE (Browser Mockup) */}
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            {/* Browser Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-6 py-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-rose-500" />
                <div className="h-3 w-3 rounded-full bg-amber-500" />
                <div className="h-3 w-3 rounded-full bg-emerald-500" />
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-1 text-[10px] font-bold text-slate-400 dark:border-slate-700 dark:bg-slate-900">
                <FiMonitor size={12} />
                <span>localhost:3000</span>
              </div>
              <FiExternalLink className="text-slate-400" size={14} />
            </div>
            {/* Iframe Preview */}
            <div className="relative h-[450px] w-full bg-white">
              {srcDoc ? (
                <iframe
                  ref={iframeRef}
                  title="preview"
                  sandbox="allow-scripts"
                  srcDoc={srcDoc}
                  className="h-full w-full animate-in fade-in duration-500"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center p-8">
                   <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-50 text-slate-200 dark:bg-slate-950">
                      <FiPlay size={32} />
                   </div>
                   <h3 className="text-sm font-bold text-slate-400">Preview Standby</h3>
                   <p className="mt-1 text-xs text-slate-300">Hit the Run button to execute your code.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* --- FOOTER TECHNICAL INFO --- */}
        <footer className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                <FiCpu />
              </div>
              <p className="text-[11px] font-medium leading-relaxed text-slate-500 dark:text-slate-400 max-w-xl">
                Code execution is isolated in a sandboxed iframe. Browser-side runtime ensures 0ms latency. 
                <span className="block mt-1 font-bold text-slate-900 dark:text-white italic">
                  *Server-side environments (Python/Node) execute via secure cluster.
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
               <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Secure</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}