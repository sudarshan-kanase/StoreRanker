import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function RatingsChart({ data }) {
  return (
    <div className="card shadow-sm border-0 rounded-4 mt-4">
      {/* Header */}
      <div className="card-header bg-white border-0 rounded-top-4">
        <h5 className="mb-0 fw-semibold">
          📊 Average Store Ratings
        </h5>
        <small className="text-muted">
          Overall performance of stores
        </small>
      </div>

      {/* Body */}
      <div className="card-body">
        {data.length === 0 ? (
          <p className="text-center text-muted my-5">
            No rating data available
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={data}
              margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
            >
              <XAxis
                dataKey="store"
                tick={{ fontSize: 12 }}
                interval={0}
                angle={-15}
                textAnchor="end"
              />
              <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} />
              <Tooltip
                cursor={{ fill: "rgba(0,0,0,0.05)" }}
              />
              <Bar
                dataKey="avg_rating"
                radius={[6, 6, 0, 0]}
                fill="#0d6efd"
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
