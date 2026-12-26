
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Sparkles } from "lucide-react";
import Sidebar from "./Sidebar";

const pageNames = {
  "/dashboard": "Overview",
  "/profile": "My profile",
  "/careers": "Career suggestions",
  "/colleges": "College suggestions",
  "/higher-studies": "Higher studies",
  "/learning-paths": "Learning paths",
  "/admin": "Admin workspace",
};

export default function AppLayout({ children }) {
  const location = useLocation();
  const pageName = pageNames[location.pathname] || "Your workspace";

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Lock background scrolling while mobile sidebar is open
  useEffect(() => {
    if (!isMobileOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isMobileOpen]);

  // Close mobile sidebar when navigating to another page
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#f7f8fc] md:flex">

      {/* Mobile sidebar backdrop */}
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 cursor-default bg-slate-950/40 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <Sidebar
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      {/* Main content */}
      <main
        inert={isMobileOpen}
        className="min-w-0 flex-1 md:h-screen md:overflow-y-auto"
      >

        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-xl sm:px-7 lg:px-10">

          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">

            <div className="flex min-w-0 items-center gap-3">

              {/* Mobile hamburger button */}
              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMobileOpen}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 md:hidden"
              >
                <Menu size={21} />
              </button>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  ONE STOP WORKSPACE
                </p>

                <p className="mt-0.5 truncate text-sm font-bold text-slate-800">
                  {pageName}
                </p>
              </div>

            </div>

            {/* Personalized message */}
            <div className="flex shrink-0 items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-indigo-700">
              <Sparkles size={14} />
              <span className="hidden sm:inline">
                Personalized for you
              </span>
              <span className="sm:hidden">
                For you
              </span>
            </div>

          </div>
        </header>

        {/* Page content */}
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9">
          {children}
        </div>

      </main>
    </div>
  );
}
