import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { api } from "../../services/api";
import { Lock, User, ArrowRight, ShieldCheck, Compass } from "lucide-react";

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const { setAdminUser, showToast } = useApp();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.login(username, password);
      if (res.success && res.user) {
        setAdminUser(res.user);
        showToast("Welcome back! Logged in as Administrator.", "success");
        navigate("/admin");
      } else {
        setError(res.message || "Invalid credentials");
        showToast("Invalid username or password", "error");
      }
    } catch (err) {
      setError("Network or server connection failed");
      showToast("Server connection error", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center space-y-3">
        <div className="w-14 h-14 rounded-2xl bg-slate-900 border-2 border-amber-500/80 p-1 mx-auto shadow-2xl flex items-center justify-center">
          <img src="/images/ahmlogo.jpg" alt="Logo" className="w-full h-full object-cover rounded-xl" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Ahmad CMS Control Portal
        </h2>
        <p className="text-xs text-amber-400 font-mono uppercase tracking-wider">
          Ahmad GeoMapping & Surveying (Pvt Ltd)
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-slate-900 py-8 px-6 sm:px-10 rounded-2xl border border-slate-800 shadow-2xl space-y-6">
          {error && (
            <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 text-xs rounded-xl text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                Username or Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-xl pl-9 pr-3 py-2.5 focus:ring-2 focus:ring-amber-500"
                  placeholder="admin"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs bg-slate-950 border border-slate-700 text-white rounded-xl pl-9 pr-3 py-2.5 focus:ring-2 focus:ring-amber-500"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Quick Demo Credentials Box */}
            <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-[11px] space-y-1">
              <div className="text-amber-400 font-bold flex items-center justify-between">
                <span>Default Access Credentials:</span>
                <button
                  type="button"
                  onClick={() => {
                    setUsername("admin");
                    setPassword("admin123");
                  }}
                  className="text-emerald-400 hover:underline"
                >
                  Auto Fill
                </button>
              </div>
              <div className="text-slate-400 font-mono">
                User: <span className="text-slate-200">admin</span> | Pass: <span className="text-slate-200">admin123</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Sign In to Admin Dashboard"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-slate-800 text-center">
            <Link to="/" className="text-xs text-slate-400 hover:text-amber-400 transition-colors">
              ← Return to Customer Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
