import { useEffect, useState } from "react";

export default function RatingModal({ store, onSubmit }) {
  const [rating, setRating] = useState("");

  // 🔹 Reset rating when store changes
  useEffect(() => {
    setRating("");
  }, [store]);

  const handleSubmit = () => {
    const numericRating = Number(rating);

    if (!numericRating || numericRating < 1 || numericRating > 5) {
      alert("Please select a rating between 1 and 5");
      return;
    }

    onSubmit(store.id, numericRating);
  };

  return (
    <div
      className="modal fade"
      id={`ratingModal-${store.id}`}
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-sm">
        <div className="modal-content border-0 shadow-lg rounded-4">

          {/* Header */}
          <div className="modal-header bg-light rounded-top-4">
            <h5 className="modal-title fw-semibold">
              ⭐ Rate Store
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>

          {/* Body */}
          <div className="modal-body">
            <h6 className="fw-bold mb-1">{store.name}</h6>
            <p className="text-muted small mb-3">
              {store.address}
            </p>

            <label className="form-label fw-semibold">
              Select Rating
            </label>

            <select
              className="form-select form-select-lg"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="">Choose rating</option>
              <option value="1">⭐ 1 – Very Bad</option>
              <option value="2">⭐⭐ 2 – Bad</option>
              <option value="3">⭐⭐⭐ 3 – Average</option>
              <option value="4">⭐⭐⭐⭐ 4 – Good</option>
              <option value="5">⭐⭐⭐⭐⭐ 5 – Excellent</option>
            </select>
          </div>

          {/* Footer */}
          <div className="modal-footer border-0 pt-0">
            <button
              type="button"
              className="btn btn-outline-secondary"
              data-bs-dismiss="modal"
            >
              Cancel
            </button>

            <button
              type="button"
              className="btn btn-primary px-4"
              data-bs-dismiss="modal"
              onClick={handleSubmit}
              disabled={!rating}
            >
              Submit
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
