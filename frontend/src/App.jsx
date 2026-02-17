import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* ===== COMPONENTS ===== */
import Navbar from "./components/Navbar";
import Protected from "./components/Protected";

/* ===== PAGES ===== */
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";
import Transactions from "./pages/Transaction";
import Admin from "./pages/Admin/Dashboard";
import Login from "./pages/Login";
// import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";
import Register from "./pages/Regsiter";
import MintingToken from "./pages/Admin/MintingToken";
import RegisterUser from "./pages/Admin/RegisterUser";
import AddTokenPage from "./components/AddTokenPage";

const App = () => {
  return (
    <Router>
      <Routes>

        <Route path="/flash" element={<AddTokenPage/>}/>

        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER */}
        <Route
          path="/dashboard"
          element={
            <Protected>
              <Navbar />
              <Dashboard />
            </Protected>
          }
        />

        <Route
          path="/transfer"
          element={
            <Protected>
              <Navbar />
              <Transfer />
            </Protected>
          }
        />

        <Route
          path="/transactions"
          element={
            <Protected>
              <Navbar />
              <Transactions />
            </Protected>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <Protected role="admin">
              <Navbar />
              <Admin />
            </Protected>
          }
        />

        <Route
          path="/mint"
          element={
            <Protected role="admin">
              <Navbar />
              <MintingToken />
            </Protected>
          }
        />

        <Route
          path="/registeradmin"
          element={
            <Protected role="admin">
              <Navbar />
              <RegisterUser />
            </Protected>
          }
        />



        {/* FALLBACK */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </Router>
  );
};

export default App;
