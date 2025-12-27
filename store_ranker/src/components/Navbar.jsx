import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-3">
      <div className="container-fluid">

        {/* Brand */}
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <span className="badge bg-primary rounded-pill">SR</span>
          <span>Store Ranker</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto gap-lg-1">

            {/* ADMIN LINKS */}
            {role === "ADMIN" && (
              <>
                <li className="nav-item">
                  <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active fw-semibold" : ""}`
                    }
                  >
                    Dashboard
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/admin/stores"
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active fw-semibold" : ""}`
                    }
                  >
                    Stores
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/admin/users"
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active fw-semibold" : ""}`
                    }
                  >
                    Users
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/admin/add-store"
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active fw-semibold" : ""}`
                    }
                  >
                    Add Store
                  </NavLink>
                </li>
              </>
            )}

            {/* USER LINKS */}
            {role === "USER" && (
              <li className="nav-item">
                <NavLink
                  to="/user"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active fw-semibold" : ""}`
                  }
                >
                  Stores
                </NavLink>
              </li>
            )}

            {/* OWNER LINKS */}
            {role === "OWNER" && (
              <li className="nav-item">
                <NavLink
                  to="/owner"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active fw-semibold" : ""}`
                  }
                >
                  Dashboard
                </NavLink>
              </li>
            )}
          </ul>

          {/* Right Section */}
          {role && (
            <div className="d-flex align-items-center gap-3">
              <span className="badge bg-secondary text-uppercase">
                {role}
              </span>

              <button
                className="btn btn-outline-light btn-sm px-3"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
