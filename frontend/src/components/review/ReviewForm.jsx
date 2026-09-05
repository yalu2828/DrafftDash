import React from "react";
import { useDispatch } from "react-redux";
import { submitReviewDecision } from "../../store/slices/reviewSlice";

function ReviewForm({
  reviewId,
  show,
  onClose,
  decision,
  setDecision,
  feedback,
  setFeedback,
}) {
  const dispatch = useDispatch();

  if (!show) return null;

  const handleSubmit = (event) => {
    event.preventDefault();

    dispatch(
      submitReviewDecision({
        reviewId,
        decision,
        feedback,
      })
    );

    onClose();
  };

  return (
    <div className="modal d-block">
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title">Review Document</h5>

              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              />
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Decision</label>

                <select
                  className="form-select"
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                >
                  <option value="APPROVED">Approve</option>
                  <option value="REJECTED">Reject</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Feedback</label>

                <textarea
                  className="form-control"
                  rows="4"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>

              <button type="submit" className="btn btn-primary">
                Submit Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ReviewForm;