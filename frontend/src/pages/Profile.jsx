
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  getStudentTrack,
  trackDetails,
} from "../utils/studentTrack";
import { updateUserProfile } from "../services/authService";
import AppLayout from "../components/AppLayout";

const fields = [
  ["name", "Full name", "text"],
  ["phone", "Phone number", "tel"],
  ["education", "Qualification / course", "text"],
  ["college", "College / institution", "text"],
  ["graduationYear", "Graduation year", "number"],
  ["location", "Preferred location", "text"],
];

const initialForm = {
  name: "",
  phone: "",
  education: "",
  educationStage: "",
  currentGoal: "",
  college: "",
  graduationYear: "",
  location: "",
  skills: "",
  interests: "",
  bio: "",
};

export default function Profile() {
  const { user, refreshUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        phone: user.phone || "",
        education: user.education || "",
        educationStage: user.educationStage || "",
        currentGoal: user.currentGoal || "",
        college: user.college || "",
        graduationYear: user.graduationYear || "",
        location: user.location || "",
        skills: (user.skills || []).join(", "),
        interests: (user.interests || []).join(", "),
        bio: user.bio || "",
      });
    }
  }, [user]);

  const change = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const inputClass =
    "w-full min-w-0 min-h-12 rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const submit = async (event) => {
    event.preventDefault();

    setBusy(true);
    setStatus("");
    setError("");

    try {
      await updateUserProfile({
        ...form,
        graduationYear: form.graduationYear
          ? Number(form.graduationYear)
          : null,
        skills: form.skills
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        interests: form.interests
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      });

      const updatedUser = await refreshUser();

      const nextTrack = getStudentTrack(updatedUser);
      const nextPage =
        trackDetails[nextTrack]?.path || "/dashboard";

      navigate(nextPage, {
        replace: true,
        state: { profileSaved: true },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save your profile."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-5xl min-w-0">

        {/* Page Heading */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                YOUR INFORMATION
              </p>

              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Student profile
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Keep your details up to date so One Stop can guide
                you toward relevant career and education opportunities.
              </p>
            </div>

            {/* Privacy Message */}
            <div className="w-full rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-center text-xs font-semibold text-emerald-700 sm:w-auto sm:shrink-0">
              <span className="inline-flex items-center gap-2">
                <span>✓</span>
                Your information stays in your account
              </span>
            </div>

          </div>
        </div>

        {/* Profile Form */}
        <form
          onSubmit={submit}
          className="w-full min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-200/50 sm:rounded-3xl sm:p-6 md:p-8"
        >

          {/* Recommendation Preferences */}
          <section className="mb-7 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/90 to-violet-50/70 p-4 sm:mb-8 sm:p-6">

            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Personalize your recommendations
            </h2>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Choose your current education stage and what you want
              to do next. Your goal takes priority when selecting recommendations.
            </p>

            <div className="mt-5 grid min-w-0 gap-5 sm:grid-cols-2">

              <label className="block min-w-0">
                <span className={labelClass}>
                  Education stage
                </span>

                <select
                  name="educationStage"
                  value={form.educationStage}
                  onChange={change}
                  className={inputClass}
                >
                  <option value="">Select your stage</option>
                  <option value="school">
                    School / 12th completed
                  </option>
                  <option value="undergraduate">
                    Undergraduate (currently pursuing a degree)
                  </option>
                  <option value="graduate">
                    Graduate (degree completed)
                  </option>
                </select>
              </label>

              <label className="block min-w-0">
                <span className={labelClass}>
                  What is your current goal?
                </span>

                <select
                  name="currentGoal"
                  value={form.currentGoal}
                  onChange={change}
                  className={inputClass}
                >
                  <option value="">Choose your current goal</option>
                  <option value="continue_education">
                    Find a college / continue my degree
                  </option>
                  <option value="higher_studies">
                    Explore higher studies
                  </option>
                  <option value="find_job">
                    Find a job / start my career
                  </option>
                  <option value="improve_skills">
                    Improve my skills
                  </option>
                </select>
              </label>

            </div>
          </section>

          {/* Personal Details */}
          <section>
            <h2 className="mb-4 text-lg font-extrabold tracking-tight text-slate-900">
              Personal and education details
            </h2>

            <div className="grid min-w-0 gap-5 sm:grid-cols-2">

              {fields.map(([name, label, type]) => (
                <label
                  key={name}
                  className="block min-w-0"
                >
                  <span className={labelClass}>
                    {label}
                  </span>

                  <input
                    name={name}
                    type={type}
                    value={form[name]}
                    onChange={change}
                    min={type === "number" ? 1980 : undefined}
                    max={type === "number" ? 2100 : undefined}
                    className={inputClass}
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                </label>
              ))}

            </div>
          </section>

          {/* Skills and Interests */}
          <section className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2">

            <label className="block min-w-0">
              <span className={labelClass}>
                Skills
              </span>

              <textarea
                name="skills"
                value={form.skills}
                onChange={change}
                rows={3}
                className={inputClass}
                placeholder="React, JavaScript, communication"
              />

              <span className="mt-1 block text-xs text-slate-400">
                Separate each skill with a comma.
              </span>
            </label>

            <label className="block min-w-0">
              <span className={labelClass}>
                Interests
              </span>

              <textarea
                name="interests"
                value={form.interests}
                onChange={change}
                rows={3}
                className={inputClass}
                placeholder="Technology, design, data analysis"
              />

              <span className="mt-1 block text-xs text-slate-400">
                Separate each interest with a comma.
              </span>
            </label>

          </section>

          {/* About Me */}
          <section className="mt-6">
            <label className="block min-w-0">
              <span className={labelClass}>
                About me
              </span>

              <textarea
                name="bio"
                value={form.bio}
                onChange={change}
                rows={4}
                maxLength={500}
                className={inputClass}
                placeholder="Tell us about your goals and what you enjoy learning."
              />

              <span className="mt-1 block text-right text-xs text-slate-400">
                {form.bio.length}/500 characters
              </span>
            </label>
          </section>

          {/* Status Messages */}
          {status && (
            <p className="mt-4 text-sm font-medium text-emerald-600">
              {status}
            </p>
          )}

          {error && (
            <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
              {error}
            </p>
          )}

          {/* Form Footer */}
          <div className="mt-7 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-xs leading-5 text-slate-400 sm:max-w-sm">
              After saving, we will take you to recommendations
              based on your selected goal.
            </p>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {busy
                ? "Saving your details…"
                : "Save & view suggestions →"}
            </button>

          </div>

        </form>
      </div>
    </AppLayout>
  );
}
