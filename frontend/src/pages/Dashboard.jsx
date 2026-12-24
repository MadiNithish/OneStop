
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  UserRound,
  CheckCircle2,
} from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import AppLayout from "../components/AppLayout";
import { getStudentTrack, trackDetails } from "../utils/studentTrack";

const icons = {
  career: BriefcaseBusiness,
  "higher-studies": GraduationCap,
  colleges: GraduationCap,
  learning: BookOpen,
  setup: UserRound,
};

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  const track = getStudentTrack(user);
  const [career, setCareer] = useState(null);

  useEffect(() => {
    if (track !== "career") {
      setCareer(null);
      return;
    }

    let cancelled = false;

    api.get("/advisor/careers")
      .then((response) => {
        if (!cancelled) {
          setCareer(response.data.recommendations?.[0] || null);
        }
      })
      .catch(() => {
        if (!cancelled) setCareer(null);
      });

    return () => {
      cancelled = true;
    };
  }, [track]);

  const recommendation = trackDetails[track];
  const TrackIcon = icons[track] || Sparkles;

  const checks = [
    user?.name,
    user?.email,
    user?.educationStage,
    user?.currentGoal,
    user?.education,
    user?.skills?.length,
    user?.interests?.length,
  ];

  const completion = Math.round(
    (checks.filter(Boolean).length / checks.length) * 100
  );

  const shortcuts = [
    {
      title: recommendation.action,
      text: recommendation.description,
      to: recommendation.path,
      icon: TrackIcon,
      tone: "bg-violet-100 text-violet-700",
    },
    ...(track !== "setup"
      ? [{
          title: "Complete your profile",
          text: "Update your education, skills, interests and goals.",
          to: "/profile",
          icon: UserRound,
          tone: "bg-blue-100 text-blue-700",
        }]
      : []),
    ...(recommendation.path !== "/learning-paths"
      ? [{
          title: "Build new skills",
          text: "Follow a structured learning roadmap.",
          to: "/learning-paths",
          icon: BookOpen,
          tone: "bg-amber-100 text-amber-700",
        }]
      : []),
  ];

  return (
    <AppLayout>

      {/* Welcome header */}
      <header className="mb-6 sm:mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">

        <div className="min-w-0">
          <p className="mb-2 text-sm font-semibold text-indigo-600">
            STUDENT WORKSPACE
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {user?.name?.split(" ")[0] || "Student"}{" "}
            <span>👋</span>
          </h1>

          <p className="mt-2 max-w-xl text-base leading-7 text-slate-500">
            Your next step, personalized around your education and goals.
          </p>
        </div>

        <div className="inline-flex max-w-full items-center rounded-2xl border border-indigo-100 bg-indigo-50 px-3 py-3 sm:px-4 text-sm text-indigo-800">
          <Sparkles className="mr-2 shrink-0" size={17} />
          Your future starts with one step.
        </div>

      </header>

      {/* Personalized journey and profile completion */}
      <section className="mb-7 grid min-w-0 gap-4 sm:gap-5 lg:grid-cols-[1.5fr_1fr]">

        {/* Journey card */}
        <div className="min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-5 sm:p-7 text-white shadow-sm">

          <p className="text-sm font-semibold text-indigo-100">
            YOUR PERSONALIZED JOURNEY
          </p>

          <h2 className="mt-3 max-w-lg text-xl sm:text-2xl font-bold leading-snug">
            {track === "setup"
              ? "Tell us where you are and where you want to go."
              : `Your next step: ${recommendation.title}.`}
          </h2>

          <p className="mt-3 max-w-xl text-base leading-7 text-indigo-100">
            {track === "setup"
              ? "Choose your education stage and current goal in your profile. One Stop will use them to select relevant recommendations."
              : recommendation.description}
          </p>

          <Link
            to={recommendation.path}
            className="mt-5 sm:mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            {recommendation.action}
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* Profile completion */}
        <div className="min-w-0 rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">

          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900">
              Profile completion
            </h3>

            <span className="text-2xl font-bold text-indigo-600">
              {completion}%
            </span>
          </div>

          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${completion}%` }}
            />
          </div>

          <p className="mt-3 text-base leading-7 text-slate-500">
            {completion === 100
              ? "Your profile looks complete. Great work!"
              : "Add your education stage, goal and skills for more relevant suggestions."}
          </p>

          <div className="mt-5 space-y-3 text-base">

            {["Basic details", "Education stage and goal", "Skills and interests"].map(
              (label, index) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-slate-600"
                >
                  <CheckCircle2
                    size={18}
                    className={
                      [
                        user?.name && user?.email,
                        user?.educationStage && user?.currentGoal,
                        user?.skills?.length && user?.interests?.length,
                      ][index]
                        ? "text-emerald-500"
                        : "text-slate-300"
                    }
                  />
                  {label}
                </div>
              )
            )}

          </div>
        </div>

      </section>

      {/* Next steps heading */}
      <div className="mb-4 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center sm:gap-3">

        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
          Your next steps
        </h2>

        <span className="text-sm text-slate-400">
          Based on your current goal
        </span>

      </div>

      {/* Recommendation cards */}
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {shortcuts.map(({ title, text, to, icon: Icon, tone }) => (
          <Link
            key={to}
            to={to}
            className="group min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
          >

            <div className="flex items-start justify-between gap-3">

              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}>
                <Icon size={21} />
              </span>

              <ArrowRight
                size={18}
                className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-600"
              />

            </div>

            <h3 className="mt-4 text-base font-bold text-slate-900">
              {title}
            </h3>

            <p className="mt-1 text-base leading-7 text-slate-500">
              {text}
            </p>

          </Link>
        ))}

      </div>

      {/* Career recommendation */}
      {track === "career" && career && (
        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

          <p className="text-sm font-bold tracking-wider text-indigo-600">
            A PLACE TO START
          </p>

          <h2 className="mt-2 text-lg font-bold text-slate-900">
            Career to explore: {career.title}
          </h2>

          <p className="mt-1 text-base leading-7 text-slate-500">
            {career.description}
          </p>

          <Link
            to="/careers"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600"
          >
            See career suggestions
            <ArrowRight size={16} />
          </Link>

        </section>
      )}

    </AppLayout>
  );
}
