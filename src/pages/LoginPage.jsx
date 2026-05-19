import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowLeft, AlertCircle } from "lucide-react";
import BackgroundEffects from "../components/BackgroundEffects";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";
import { roleDashboardPaths } from "../types/auth";

const demoAccounts = [
  { email: "super@gradmaze.com", role: "Super Admin" },
  { email: "admin@gradmaze.com", role: "Admin" },
  { email: "trainer@gradmaze.com", role: "Trainer" },
  { email: "student@gradmaze.com", role: "Student" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("student@gradmaze.com");
  const [password, setPassword] = useState("admin123");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, isAuthenticated, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && isAuthenticated && user) {
      navigate(roleDashboardPaths[user.role], { replace: true });
    }
  }, [authLoading, isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      const stored = localStorage.getItem("gradmaze_user");
      const u = stored ? JSON.parse(stored) : null;
      if (u?.role) navigate(roleDashboardPaths[u.role]);
    } catch (err) {
      const msg =
        (err?.response?.data?.message) ||
        "Login failed. Is the server running?";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      <BackgroundEffects />
      <div className="relative flex min-h-screen flex-col lg:flex-row">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12"
        >
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-gray-900 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 flex items-center gap-3">
              <Logo className="h-12 w-12" imgClassName="h-12" />
            </div>

            {error && (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm text-gray-700">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-xl border border-blue/10 bg-white/5 py-3 pl-11 pr-4 text-white focus:border-brand-500/50 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-gray-700">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full rounded-xl border border-blue/10 bg-white/5 py-3 pl-11 pr-12 text-white focus:border-brand-500/50 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                  >
                    {showPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                className="w-full rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 py-4 font-semibold text-white disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Sign In"}
              </motion.button>
            </form>

            <p className="mt-6 text-xs text-slate-500">Demo accounts (password):</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {demoAccounts.map((a) => (
                <button
                  key={a.email}
                  type="button"
                  onClick={() => setEmail(a.email)}
                  className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 hover:border-brand-500/30 hover:text-brand-300"
                >
                  {a.role}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="relative hidden flex-1 items-center justify-center lg:flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-br from-brand-600/30 via-slate-900 to-indigo-900/50"
          />
          <div className="relative max-w-lg px-12 text-center">
            <h2 className="font-display text-3xl font-bold text-white">
              Complete Institute Management
            </h2>
            <p className="mt-4 text-slate-300">
              Admissions · Fees · Attendance · Certificates · Placements · Coding Challenges
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
