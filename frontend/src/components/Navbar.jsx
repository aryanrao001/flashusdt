import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/Context";

export default function Navbar() {
  const navigate = useNavigate();
  const { csrfToken, refreshCsrf } = useContext(AppContext);
  const [loading, setLoading] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const handleLogout = async () => {
    if (!csrfToken) return;

    try {
      setLoading(true);

      await axios.post(
        `${backendUrl}/api/logout`,
        {},
        {
          withCredentials: true,
          headers: {
            "X-CSRF-Token": csrfToken,
          },
        }
      );

      // refresh CSRF after logout
      await refreshCsrf();

      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Logout failed", err);
      alert("Logout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <nav className="w-full sticky top-0 z-50">
      <div
        className="flex items-center justify-between px-6 py-4
                   bg-gradient-to-r from-cyan-500 to-blue-600
                   shadow-lg shadow-cyan-500/30"
      >
        {/* LEFT */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center
                       bg-white/20 backdrop-blur-md"
          >
            <span className="text-xl">💎</span>
          </div>

          <span className="text-white font-extrabold text-lg tracking-tight">
            USDT Wallet Manager
          </span>
        </div>

        {/* RIGHT */}
        <button
          onClick={handleLogout}
          disabled={loading}
          className="px-4 py-2 rounded-xl text-sm font-semibold
                     bg-white/15 text-white
                     hover:bg-white/25 transition
                     border border-white/20
                     disabled:opacity-50"
        >
          {loading ? "Logging out..." : "Logout"}
        </button>
      </div>
    </nav>
  );
}
