import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function StoreListAdmin() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await axios.get("/admin/stores");
      setStores(res.data);
    } catch (err) {
      console.error("Failed to load stores", err);
    } finally {
      setLoading(false);
    }
  };

  // 🗑️ DELETE STORE (confirm)
  const deleteStore = async (id) => {
    if (!window.confirm("Are you sure you want to delete this store?")) return;

    try {
      await axios.delete(`/admin/stores/${id}`);
      fetchStores();
    } catch {
      alert("Failed to delete store");
    }
  };

  const filteredStores = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container-fluid px-4 py-4">
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h2 className="fw-bold mb-1">Store Management</h2>
            <p className="text-muted mb-0">
              View, search and manage stores
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-3">
          <input
            className="form-control form-control-lg shadow-sm"
            placeholder="🔍 Search by name, email or address"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Content */}
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-0">
            {loading ? (
              <div className="text-center py-5">
                <div
                  className="spinner-border text-primary mb-3"
                  role="status"
                ></div>
                <p className="text-muted">Loading stores...</p>
              </div>
            ) : filteredStores.length === 0 ? (
              <div className="text-center py-5">
                <div className="fs-1 mb-2">🏬</div>
                <h5>No stores found</h5>
                <p className="text-muted">
                  Try a different search or add a new store
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: "60px" }}>Sr</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Address</th>
                      <th>Rating</th>
                      <th className="text-end">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredStores.map((store, index) => (
                      <tr key={store.id}>
                        <td className="fw-semibold">
                          {index + 1}
                        </td>
                        <td className="fw-semibold">
                          {store.name}
                        </td>
                        <td>{store.email}</td>
                        <td className="text-muted">
                          {store.address}
                        </td>
                        <td>
                          {store.rating && Number(store.rating) > 0 ? (
                            <span className="badge bg-success">
                              ⭐ {Number(store.rating).toFixed(1)}
                            </span>
                          ) : (
                            <span className="badge bg-secondary">
                              No ratings
                            </span>
                          )}
                        </td>
                        <td className="text-end">
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => deleteStore(store.id)}
                          >
                            🗑️ Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
