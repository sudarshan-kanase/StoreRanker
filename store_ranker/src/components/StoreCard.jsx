import RatingModal from "./RatingModal";

export default function StoreCard({ store, onRate }) {
  const overallRating =
    store.avgRating && Number(store.avgRating) > 0
      ? Number(store.avgRating).toFixed(1)
      : null;

  return (
    <div className="card border-0 shadow-sm rounded-4 mb-3">
      <div className="card-body p-4">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title fw-semibold mb-0">
            {store.name}
          </h5>

          {overallRating ? (
            <span className="badge bg-success rounded-pill">
              ⭐ {overallRating}
            </span>
          ) : (
            <span className="badge bg-secondary rounded-pill">
              No ratings
            </span>
          )}
        </div>

        {/* Address */}
        <p className="text-muted small mb-3">
          📍 {store.address}
        </p>

        {/* Ratings Info */}
        <div className="mb-3">
          <div className="d-flex align-items-center gap-2">
            <span className="fw-semibold">Your Rating:</span>
            {store.userRating ? (
              <span className="badge bg-primary">
                ⭐ {store.userRating}
              </span>
            ) : (
              <span className="text-muted small">
                Not rated yet
              </span>
            )}
          </div>
        </div>

        {/* Action */}
        <button
          className="btn btn-outline-primary btn-sm px-3"
          data-bs-toggle="modal"
          data-bs-target={`#ratingModal-${store.id}`}
        >
          {store.userRating ? "Update Rating" : "Rate Store"}
        </button>
      </div>

      {/* Rating Modal */}
      <RatingModal store={store} onSubmit={onRate} />
    </div>
  );
}
