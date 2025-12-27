import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "../api/axios";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (form.name.length < 20 || form.name.length > 60) {
      return "Name must be between 20 and 60 characters";
    }

    if (form.address.length > 400) {
      return "Address must be max 400 characters";
    }

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;

    if (!passwordRegex.test(form.password)) {
      return "Password must be 8–16 chars, include 1 uppercase & 1 special character";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return "Invalid email format";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      await axios.post("/auth/signup", form);
      alert("Signup successful! Please login.");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4 p-md-5">

                {/* Header */}
                <h3 className="text-center fw-bold mb-1">
                  Create Account
                </h3>
                <p className="text-center text-muted mb-4">
                  Join Store Ranker today
                </p>

                {/* Error */}
                {error && (
                  <div className="alert alert-danger py-2">
                    {error}
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>
                    <input
                      className="form-control form-control-lg"
                      name="name"
                      placeholder="Enter full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <small className="text-muted">
                      20–60 characters
                    </small>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Email
                    </label>
                    <input
                      className="form-control form-control-lg"
                      name="email"
                      type="email"
                      placeholder="Enter email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Address
                    </label>
                    <textarea
                      className="form-control form-control-lg"
                      name="address"
                      rows="3"
                      placeholder="Enter address"
                      value={form.address}
                      onChange={handleChange}
                      required
                    />
                    <small className="text-muted">
                      Max 400 characters
                    </small>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Password
                    </label>
                    <input
                      className="form-control form-control-lg"
                      name="password"
                      type="password"
                      placeholder="Create password"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                    <small className="text-muted">
                      8–16 chars, 1 uppercase & 1 special char
                    </small>
                  </div>

                  <button
                    className="btn btn-primary btn-lg w-100 mt-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        ></span>
                        Creating account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </form>

                {/* Footer */}
                <div className="text-center mt-4">
                  <span className="text-muted">
                    Already have an account?
                  </span>{" "}
                  <Link
                    to="/"
                    className="fw-semibold text-decoration-none"
                  >
                    Login
                  </Link>
                </div>

              </div>
            </div>

            <p className="text-center text-muted mt-3 small">
              © {new Date().getFullYear()} Store Ranker
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
