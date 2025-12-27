import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";
import RatingsChart from "../components/RatingsChart";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([loadDashboard(), loadChart()]).finally(() =>
      setLoading(false)
    );
  }, []);

  const loadDashboard = async () => {
    const res = await axios.get("/admin/dashboard");
    setStats(res.data);
  };

  const loadChart = async () => {
    const res = await axios.get("/admin/ratings/chart");
    setChartData(res.data);
  };
  const exportUsersCSV = async () => {
  try {
    const res = await axios.get("/admin/export/users", {
      responseType: "blob", // 🔥 IMPORTANT
    });

    const blob = new Blob([res.data], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "users.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url);
  // eslint-disable-next-line no-unused-vars
  } catch (err) {
    alert("Failed to export users CSV");
  }
};


  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container-fluid px-4 py-4">
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h2 className="fw-bold mb-1">Admin Dashboard</h2>
            <p className="text-muted mb-0">Overview & analytics</p>
          </div>

          {/* Actions */}
          <button
            className="btn btn-success d-flex align-items-center gap-2"
            onClick={exportUsersCSV}
          >
            ⬇️ Export Users CSV
          </button>
        </div>

        {/* Stats */}
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body text-center py-4">
                <div className="fs-1 mb-1">👥</div>
                <h6 className="text-muted">Total Users</h6>
                <h3 className="fw-bold mb-0">
                  {loading ? "—" : stats.totalUsers}
                </h3>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body text-center py-4">
                <div className="fs-1 mb-1">🏬</div>
                <h6 className="text-muted">Total Stores</h6>
                <h3 className="fw-bold mb-0">
                  {loading ? "—" : stats.totalStores}
                </h3>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body text-center py-4">
                <div className="fs-1 mb-1">⭐</div>
                <h6 className="text-muted">Total Ratings</h6>
                <h3 className="fw-bold mb-0">
                  {loading ? "—" : stats.totalRatings}
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="mt-4">
          <RatingsChart data={chartData} />
        </div>
      </div>
    </div>
  );
}
