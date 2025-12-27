import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function OwnerDashboard() {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRatings();
  }, []);

  const loadRatings = async () => {
    try {
      const res = await axios.get("/owner/ratings");
      setRatings(res.data);
    } catch (err) {
      console.error("Failed to load ratings", err);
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
          <h2 className="fw-bold mb-1">Owner Dashboard</h2>
          <p className="text-muted mb-0">
            Customer ratings for your store
          </p>
        </div>

        {/* Content */}
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body">

            {loading ? (
              <div className="text-center py-5">
                <div
                  className="spinner-border text-primary mb-3"
                  role="status"
                ></div>
                <p className="text-muted">
                  Loading ratings...
                </p>
              </div>
            ) : ratings.length === 0 ? (
              <div className="text-center py-5">
                <div className="fs-1 mb-2">⭐</div>
                <h5>No ratings yet</h5>
                <p className="text-muted">
                  Customers haven’t rated your store yet.
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>User</th>
                      <th>Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ratings.map((r, i) => (
                      <tr key={i}>
                        <td className="fw-semibold">
                          {r.name}
                        </td>
                        <td>
                          <span className="badge bg-success fs-6">
                            ⭐ {r.rating}
                          </span>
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
