import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchReviewById,
  submitReviewDecision,
  escalateReview,
  clearReviewError,
  clearReviewSuccess
} from "../../store/slices/reviewSlice";

const ReviewForm = () => {
  const { reviewId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedReview, loading, success, error } = useSelector(
    (state) => state.reviews
  );

  const { role } = useSelector((state) => state.auth);

  const [feedback, setFeedback] = useState("");
  const [escalationReason, setEscalationReason] = useState("");

  useEffect(() => {
    dispatch(fetchReviewById(reviewId));
    dispatch(clearReviewError());
    dispatch(clearReviewSuccess());
  }, [dispatch, reviewId]);

  useEffect(() => {
    if (selectedReview) {
      setFeedback(selectedReview.feedback || "");
    }
  }, [selectedReview]);

  useEffect(() => {
    if (success) {
      navigate("/reviews");
    }
  }, [success, navigate]);

  const handleDecision = (status) => {
    dispatch(
      submitReviewDecision({
        reviewId,
        decision: {
          status,
          feedback
        }
      })
    );
  };

  const handleEscalate = () => {
    dispatch(
      escalateReview({
        reviewId,
        escalation: {
          reason: escalationReason
        }
      })
    );
  };

  if (loading && !selectedReview) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading review...</p>
      </div>
    );
  }

  if (!selectedReview) {
    return (
      <div className="container py-5 text-center">
        <h4>Review not found</h4>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Review Document</h4>
        </div>

        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-4">
            <h5>{selectedReview.documentTitle}</h5>

            <p className="text-muted mb-2">
              Workspace: {selectedReview.workspaceName}
            </p>

            <p className="text-muted mb-2">
              Submitted By: {selectedReview.authorName}
            </p>

            <span
              className={`badge ${
                selectedReview.status === "PENDING"
                  ? "bg-warning text-dark"
                  : selectedReview.status === "APPROVED"
                  ? "bg-success"
                  : "bg-danger"
              }`}
            >
              {selectedReview.status}
            </span>
          </div>

          <div className="mb-4">
            <label htmlFor="review-feedback" className="form-label">
              Feedback
            </label>

            <textarea
              id="review-feedback"
              className="form-control"
              rows="5"
              placeholder="Enter review comments"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            ></textarea>
          </div>

          <div className="d-flex flex-wrap gap-2 mb-4">
            <button
              className="btn btn-success"
              disabled={loading}
              onClick={() => handleDecision("APPROVED")}
            >
              Approve
            </button>

            <button
              className="btn btn-danger"
              disabled={loading}
              onClick={() => handleDecision("REJECTED")}
            >
              Reject
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate("/reviews")}
            >
              Cancel
            </button>
          </div>

          {role === "PROJECT_DIRECTOR" && (
            <div className="border-top pt-4">
              <h5>Escalate Review</h5>

              <div className="mb-3">
                <label htmlFor="escalation-reason" className="form-label">
                  Escalation Reason
                </label>

                <textarea
                  id="escalation-reason"
                  className="form-control"
                  rows="3"
                  placeholder="Enter escalation reason"
                  value={escalationReason}
                  onChange={(e) => setEscalationReason(e.target.value)}
                ></textarea>
              </div>

              <button
                className="btn btn-warning"
                disabled={loading || escalationReason.trim() === ""}
                onClick={handleEscalate}
              >
                Escalate Review
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewForm;