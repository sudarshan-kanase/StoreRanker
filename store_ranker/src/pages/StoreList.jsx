// src/pages/StoreList.jsx
import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";
import StoreCard from "../components/StoreCard";

export default function StoreList() {
  const [stores, setStores] = useState([]);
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
      loadStores();
    } catch {
      alert("Rating failed");
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container-fluid px-4 py-4">
        {/* Header */}
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Stores</h2>
          <p className="text-muted mb-0">
            Browse available stores and rate them
          </p>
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
        ) : stores.length === 0 ? (
          <div className="text-center py-5">
            <div className="fs-1 mb-2">🏬</div>
            <h5>No stores available</h5>
            <p className="text-muted">
              Stores will appear here once added by admin
            </p>
          </div>
        ) : (
          <div className="row">
            {stores.map((store) => (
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
