import { useContext, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/Context";

export default function Protected({ children, role }) {
  const { user, loading } = useContext(AppContext);

  useEffect(() => {
    console.log(user);
  }, [])
  

  /* ---------------------------
     LOADING STATE
  ---------------------------- */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-300">
        Checking authentication...
      </div>
    );
  }

  /* ---------------------------
     NOT LOGGED IN
  ---------------------------- */
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  /* ---------------------------
     ROLE MISMATCH HANDLING
  ---------------------------- */
  if (role && user.role !== role) {
    // Logged-in user but wrong role
    if (user.role === "admin") {
      return <Navigate to="/admin" replace />;
    }

    // default: normal user
    return <Navigate to="/dashboard" replace />;
  }

  /* ---------------------------
     ACCESS GRANTED
  ---------------------------- */
  return children;
}
