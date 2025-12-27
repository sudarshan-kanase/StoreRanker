import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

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

        {/* ADMIN MENU */}
        {role === "ADMIN" && (
          <>
            <li className="nav-item">
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `nav-link d-flex align-items-center gap-2 ${
                    isActive
                      ? "active bg-primary fw-semibold"
                      : "text-white"
                  }`
                }
              >
                📊 Dashboard
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/admin/stores"
                className={({ isActive }) =>
                  `nav-link d-flex align-items-center gap-2 ${
                    isActive
                      ? "active bg-primary fw-semibold"
                      : "text-white"
                  }`
                }
              >
                🏬 Stores
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                  `nav-link d-flex align-items-center gap-2 ${
                    isActive
                      ? "active bg-primary fw-semibold"
                      : "text-white"
                  }`
                }
              >
                👥 Users
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/admin/add-store"
                className={({ isActive }) =>
                  `nav-link d-flex align-items-center gap-2 ${
                    isActive
                      ? "active bg-primary fw-semibold"
                      : "text-white"
                  }`
                }
              >
                ➕ Add Store
              </NavLink>
            </li>
          </>
        )}

        {/* USER MENU */}
        {role === "USER" && (
          <li className="nav-item">
            <NavLink
              to="/user"
              className={({ isActive }) =>
                `nav-link d-flex align-items-center gap-2 ${
                  isActive
                    ? "active bg-primary fw-semibold"
                    : "text-white"
                }`
              }
            >
              🛒 Store List
            </NavLink>
          </li>
        )}

        {/* OWNER MENU */}
        {role === "OWNER" && (
          <li className="nav-item">
            <NavLink
              to="/owner"
              className={({ isActive }) =>
                `nav-link d-flex align-items-center gap-2 ${
                  isActive
                    ? "active bg-primary fw-semibold"
                    : "text-white"
                }`
              }
            >
              ⭐ Ratings Dashboard
            </NavLink>
          </li>
        )}
      </ul>

      {/* Spacer */}
      <div className="mt-auto pt-4">
        <button
          className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center gap-2"
          onClick={logout}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}
