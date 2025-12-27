import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProtectedRoute({ children, role }) {
  const [checking, setChecking] = useState(true);

  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  useEffect(() => {
    // simulate auth check (future ready)
    setChecking(false);
  }, []);

  /* ================= LOADING STATE ================= */
  if (checking) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">
        <div className="text-center">
          <div
            className="spinner-border text-primary mb-3"
            role="status"
          ></div>
          <p className="text-muted fw-semibold">
            Checking permissions...
          </p>
        </div>
      </div>
    );
  }

  /* ================= AUTH CHECK ================= */

  // ❌ Not logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // ❌ Logged in but wrong role
  if (role && userRole !== role) {
    return <Navigate to="/" replace />;
  }

  // ✅ Authorized
  return children;
}
