import { NavLink, useNavigate } from "react-router-dom";
import useTheme from "../hooks/useTheme";

export default function Sidebar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  const navClass = ({ isActive }) =>
    `nav-link d-flex align-items-center gap-2 ${
      isActive ? "active bg-primary fw-semibold" : "text-white"
    }`;

  return (
    <div
      className="bg-dark text-white d-flex flex-column p-3 shadow"
      style={{ width: "240px", minHeight: "100vh" }}
    >
      {/* Brand */}
      <div className="text-center mb-4">
        <div className="fw-bold fs-5">Store Ranker</div>
        <small className="text-muted text-uppercase">
          {role} Panel
        </small>
      </div>

      {/* Menu */}
      <ul className="nav nav-pills flex-column gap-1">

        {role === "ADMIN" && (
          <>
            <li className="nav-item">
              <NavLink to="/admin" className={navClass}>
                📊 Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/admin/stores" className={navClass}>
                🏬 Stores
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/admin/users" className={navClass}>
                👥 Users
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/admin/add-store" className={navClass}>
                ➕ Add Store
              </NavLink>
            </li>
          </>
        )}

        {role === "USER" && (
          <li className="nav-item">
            <NavLink to="/user" className={navClass}>
              🛒 Store List
            </NavLink>
          </li>
        )}

        {role === "OWNER" && (
          <li className="nav-item">
            <NavLink to="/owner" className={navClass}>
              ⭐ Ratings Dashboard
            </NavLink>
          </li>
        )}

        {/* PROFILE */}
        <li className="nav-item mt-2">
          <NavLink to="/profile" className={navClass}>
            👤 My Profile
          </NavLink>
        </li>
      </ul>

      {/* THEME TOGGLE */}
      <div className="mt-3">
        <button
          className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center gap-2"
          onClick={toggleTheme}
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>

      {/* LOGOUT */}
      <div className="mt-auto pt-4">
        <button
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2"
          onClick={logout}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}
