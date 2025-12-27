import { useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function AddStore() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    owner_id: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitStore = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name || !form.email || !form.address || !form.owner_id) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await axios.post("/admin/store", {
        name: form.name,
        email: form.email,
        address: form.address,
        owner_id: Number(form.owner_id),
      });

      setForm({
        name: "",
        email: "",
        address: "",
        owner_id: "",
      });

      setSuccess("Store added successfully 🎉");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add store");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container-fluid px-4 py-4">
        {/* Header */}
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Add New Store</h2>
          <p className="text-muted mb-0">
            Create a new store and assign an owner
          </p>
        </div>

        {/* Card */}
        <div className="row">
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">

                {error && (
                  <div className="alert alert-danger">{error}</div>
                )}

                {success && (
                  <div className="alert alert-success">{success}</div>
                )}

                <form onSubmit={submitStore}>
                  {/* Store Name */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Store Name
                    </label>
                    <input
                      className="form-control"
                      name="name"
                      placeholder="Enter store name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Store Email */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Store Email
                    </label>
                    <input
                      className="form-control"
                      name="email"
                      type="email"
                      placeholder="store@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Address */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Address
                    </label>
                    <textarea
                      className="form-control"
                      name="address"
                      rows="3"
                      placeholder="Store address"
                      value={form.address}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Owner ID */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Owner ID
                    </label>
                    <input
                      className="form-control"
                      name="owner_id"
                      placeholder="Enter owner user ID"
                      value={form.owner_id}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Submit */}
                  <button
                    className="btn btn-primary px-4"
                    disabled={loading}
                  >
                    {loading ? "Adding Store..." : "Add Store"}
                  </button>
                </form>

              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
