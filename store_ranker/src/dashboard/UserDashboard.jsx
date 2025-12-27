import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";
import StoreCard from "../components/StoreCard";

export default function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      const res = await axios.get("/user/stores");
      setStores(res.data);
    } catch (err) {
      console.error("Failed to load stores", err);
    } finally {
      setLoading(false);
    }
  };

  const rateStore = async (storeId, rating) => {
    try {
      await axios.post("/user/rate", {
        store_id: storeId,
        rating: Number(rating),
      });
      loadStores(); // refresh ratings
    } catch {
      alert("Rating failed");
    }
  };

  const filteredStores = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container-fluid px-4 py-4">
        {/* Header */}
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Explore Stores</h2>
          <p className="text-muted mb-0">
            Browse and rate stores near you
          </p>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            className="form-control form-control-lg shadow-sm"
            placeholder="🔍 Search store by name or address"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Content */}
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
              Try searching with a different name or address
            </p>
          </div>
        ) : (
          <div className="row">
            {filteredStores.map((store) => (
              <div key={store.id} className="col-lg-6">
                <StoreCard
                  store={store}
                  onRate={rateStore}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
