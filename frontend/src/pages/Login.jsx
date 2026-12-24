
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Compass, Eye, EyeOff } from "lucide-react";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const result = await login(form);
      navigate(result.user?.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden flex-col justify-between bg-gradient-to-br from-indigo-800 via-indigo-700 to-violet-700 p-12 text-white lg:flex">

        <Link to="/" className="flex items-center gap-3 text-xl font-extrabold">
          <Compass />
          One Stop.
        </Link>

        <div className="max-w-lg">
          <p className="text-sm font-bold tracking-widest text-indigo-200">
            YOUR FUTURE, ONE STEP AT A TIME
          </p>

          <h1 className="mt-5 text-5xl font-bold leading-tight">
            Find direction. Build confidence. Move forward.
          </h1>

          <p className="mt-5 leading-7 text-indigo-100">
            Bring your career exploration, college discovery and learning
            goals together in one place.
          </p>
        </div>

        <p className="text-sm text-indigo-200">
          Personalized Career and Education Advisor
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-md">

          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="mb-8">

            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-600 text-white">
              <Compass />
            </span>

            <h2 className="mt-6 text-3xl font-bold text-slate-900">
              Welcome back
            </h2>

            <p className="mt-2 text-slate-500">
              Log in to continue your One Stop journey.
            </p>

          </div>

          <form onSubmit={submit} className="space-y-5">

            {/* Email */}
            <label className="block">

              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Email address
              </span>

              <input
                required
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />

            </label>

            {/* Password */}
            <label className="block">

              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </span>

              <div className="relative">

                <input
                  required
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-indigo-600"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

            </label>

            {/* Error Message */}
            {error && (
              <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
                {error}
              </p>
            )}

            {/* Login Button */}
            <button
              disabled={busy}
              className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Log in"}
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            New to One Stop?{" "}
            <Link
              to="/register"
              className="font-semibold text-indigo-600"
            >
              Create an account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
