import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/Context";
import { showSuccess, showError } from "../utils/alert";

export default function Login() {
  const { csrfToken, loading: csrfLoading, verifyUser } = useContext(AppContext);
  const navigate = useNavigate();

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!csrfToken) return;

    try {
      setLoading(true);

      /* ===== LOGIN ===== */
      const res = await axios.post(
        `${backendUrl}/api/login`,
        form,
        {
          withCredentials: true,
          headers: {
            "X-CSRF-Token": csrfToken,
          },
        }
      );
      verifyUser();


      showSuccess(res.data.message || "Login successful");

      /* ===== VERIFY USER ===== */
      setTimeout(async () => {
        try {
          const verifyRes = await axios.get(
            `${backendUrl}/api/verify-user`,
            { withCredentials: true }
          );

          console.log(verifyRes);

          const user = verifyRes.data.user;
          console.log(user.role);

          if (user?.role == "admin") {
            navigate("/admin", { replace: true });
          } else {
            navigate("/dashboard", { replace: true });
          }
        } catch (err) {
          showError("Session verification failed");
        }
      }, 800); // smooth UX delay

    } catch (error) {
      showError(
        error?.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  if (csrfLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-gray-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6
                    bg-gradient-to-br from-black via-slate-900 to-indigo-950">

      <div className="w-full max-w-md rounded-2xl p-10
                      bg-[#0b1220]/90 backdrop-blur-xl
                      border border-white/10
                      shadow-2xl text-center">

        {/* LOGO */}
        <div className="mb-8">
          <div
            className="w-20 h-20 mx-auto mb-5 rounded-2xl flex items-center justify-center
                       bg-gradient-to-br from-indigo-500 to-cyan-500
                       shadow-[0_10px_30px_rgba(56,189,248,0.35)]"
          >
            <span className="text-4xl">💎</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight
                         bg-gradient-to-r from-cyan-400 to-indigo-400
                         bg-clip-text text-transparent mb-2">
            USDT Wallet Manager
          </h1>

          <p className="text-slate-400 text-sm font-medium">
            Secure crypto wallet & internal ledger
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="text-left">
          <div className="mb-5">
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl
                         bg-[#020617] text-slate-200
                         border border-white/10
                         focus:outline-none focus:border-cyan-500
                         focus:ring-4 focus:ring-cyan-500/10 transition"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl
                         bg-[#020617] text-slate-200
                         border border-white/10
                         focus:outline-none focus:border-cyan-500
                         focus:ring-4 focus:ring-cyan-500/10 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-white
                       bg-gradient-to-r from-cyan-500 to-indigo-600
                       hover:-translate-y-0.5 transition-all
                       shadow-lg shadow-cyan-500/30
                       disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {!loading ? (
              "Sign In"
            ) : (
              <div className="w-5 h-5 mx-auto border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
          </button>
        </form>

        {/* INFO */}
        <div className="mt-6 p-4 rounded-xl
                        bg-white/5 border border-white/10 text-left">
          <div className="text-sm text-slate-400 leading-relaxed">
            <div className="font-semibold text-slate-200 mb-1">
              🔐 Secure Login
            </div>
            Session-based authentication with CSRF protection
          </div>
        </div>

        {/* SECURITY */}
        <div className="mt-6 flex items-center justify-center gap-2
                        text-xs text-slate-500 font-semibold">
          <span>🔒</span>
          <span>256-bit encrypted session</span>
        </div>
      </div>
    </div>
  );
}
