
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  ShieldCheck,
  LogOut,
  Compass,
  ChevronRight,
  Sparkles,
  X,
  BookOpen,
} from "lucide-react";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getStudentTrack, trackDetails } from "../utils/studentTrack";

export default function Sidebar({ isMobileOpen, onClose }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const track = getStudentTrack(user);
  const details = trackDetails[track] || trackDetails.setup;

  const links = [
    { label: "Overview", to: "/dashboard", icon: LayoutDashboard },
    { label: "My Profile", to: "/profile", icon: UserRound },
    { label: "My suggestions", to: details.path, icon: Sparkles },
    { label: "Learning paths", to: "/learning-paths", icon: BookOpen },
  ];

  const initials = (user?.name || "Student")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
    }`;

  const handleLogout = () => {
    onClose?.();
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      aria-label="Main navigation"
      aria-hidden={!isMobileOpen}
      className={`
        one-stop-sidebar fixed inset-y-0 left-0 z-50
        flex h-[100dvh] w-[280px] max-w-[85vw] shrink-0 flex-col
        overflow-hidden overscroll-contain touch-pan-y
        border-r border-slate-200 bg-white
        shadow-xl transition-transform duration-300 ease-in-out
        md:sticky md:top-0 md:z-auto md:h-screen md:w-[272px]
        md:max-w-none md:translate-x-0 md:shadow-none
        ${
          isMobileOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }
      `}
    >
      {/* Sidebar main section */}
      <div className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain touch-pan-y px-4 pb-4 pt-5 sm:px-5 md:px-5 md:pt-7">

        {/* Logo and mobile close button */}
        <div className="mb-8 flex items-center justify-between">

          <button
            type="button"
            onClick={() => {
              onClose?.();
              navigate("/dashboard");
            }}
            className="flex items-center gap-3 text-left"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg">
              <Compass size={23} />
            </span>

            <span>
              <span className="block text-[21px] font-extrabold text-slate-950">
                One Stop<span className="text-indigo-600">.</span>
              </span>

              <span className="mt-0.5 block text-[11px] font-medium text-slate-400">
                YOUR FUTURE, IN FOCUS
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <nav className="flex flex-col gap-1.5">
          {links.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={navClass}
            >
              <Icon size={18} className="shrink-0" />
              <span>{label}</span>

              {label === "My suggestions" && (
                <span className="ml-auto rounded-md bg-white px-1.5 py-0.5 text-[9px] font-bold text-indigo-600 ring-1 ring-indigo-100">
                  FOR YOU
                </span>
              )}
            </NavLink>
          ))}

          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              onClick={onClose}
              className={navClass}
            >
              <ShieldCheck size={18} />
              Admin panel
            </NavLink>
          )}
        </nav>

        {/* Next step card */}
        <div className="mt-7 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-4">
          <div className="flex items-center gap-2 text-indigo-700">
            <Sparkles size={17} />
            <span className="text-xs font-bold">
              Your next step
            </span>
          </div>

          <p className="mt-2 text-xs leading-5 text-slate-600">
            {details.description}
          </p>

          <button
            type="button"
            onClick={() => {
              onClose?.();
              navigate(details.path);
            }}
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900"
          >
            Explore suggestions
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Account section */}
      <div className="shrink-0 border-t border-slate-100 bg-white p-4">

        <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Account
        </p>

        <NavLink
          to="/profile"
          onClick={onClose}
          title="View and edit your profile"
          className="group flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition hover:border-slate-200 hover:bg-slate-50"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-100 text-sm font-extrabold text-indigo-700">
            {initials || "S"}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-bold text-slate-800">
              {user?.name || "Student"}
            </span>

            <span className="block truncate text-xs text-slate-500">
              {user?.email || "Edit your account"}
            </span>

            <span className="mt-1 block text-[10px] font-semibold text-indigo-600">
              View / edit profile
            </span>
          </span>

          <ChevronRight size={16} className="shrink-0 text-slate-400" />
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut size={17} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
