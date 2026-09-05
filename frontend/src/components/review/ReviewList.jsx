import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPendingReviews,
  fetchAllPendingReviews
} from "../../store/slices/reviewSlice";
import SearchFilterBar from "../common/SearchFilterBar";
import EmptyState from "../common/EmptyState";

const ReviewList = () => {
  const dispatch = useDispatch();

  const { pendingReviews, loading } = useSelector((state) => state.reviews);
  const { role } = useSelector((state) => state.auth);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  useEffect(() => {
    if (role === "PROJECT_DIRECTOR") {
      dispatch(fetchAllPendingReviews());
    } else {
      dispatch(fetchPendingReviews());
    }
  }, [dispatch, role]);

  const filteredReviews = useMemo(() => {
    return pendingReviews.filter((review) => {
      const matchesSearch =
        (review.documentTitle || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        (review.reviewerName || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === "ALL" || review.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [pendingReviews, searchTerm, filterStatus]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading reviews...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary">Pending Reviews</h2>

          <p className="text-muted mb-0">
            Review submitted documents awaiting approval.
          </p>
        </div>

        <span className="badge bg-primary fs-6">
          {filteredReviews.length} Reviews
        </span>
      </div>

      <SearchFilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filterValue={filterStatus}
        onFilterChange={setFilterStatus}
        placeholder="Search document or reviewer"
      />

      {filteredReviews.length === 0 ? (
        <EmptyState
          title="No pending reviews"
          description="There are no reviews matching the selected filters."
        />
      ) : (
        <div className="row g-4">
          {filteredReviews.map((review) => (
            <div className="col-md-6 col-lg-4" key={review.id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="fw-bold">{review.documentTitle}</h5>

                    <span
                      className={`badge ${
                        review.status === "PENDING"
                          ? "bg-warning text-dark"
                          : review.status === "APPROVED"
                          ? "bg-success"
                          : review.status === "REJECTED"
                          ? "bg-danger"
                          : "bg-secondary"
                      }`}
                    >
                      {review.status}
                    </span>
                  </div>

                  <div className="small text-secondary mb-3">
                    <div>
                      Submitted By: {review.authorName || review.createdBy}
                    </div>

                    <div>
                      Reviewer: {review.reviewerName || "Not Assigned"}
                    </div>

                    <div>Workspace: {review.workspaceName}</div>

                    <div>Submitted On: {review.submittedAt}</div>
                  </div>

                  <p className="text-muted">
                    {review.summary || "No review summary available."}
                  </p>

                  <div className="d-grid">
                    <Link
                      to={`/reviews/${review.id}`}
                      className="btn btn-outline-primary"
                    >
                      Open Review
                    </Link>
                  </div>
                </div>

                <div className="card-footer bg-white border-0">
                  <small className="text-muted">
                    Priority: {review.priority || "Normal"}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewList;