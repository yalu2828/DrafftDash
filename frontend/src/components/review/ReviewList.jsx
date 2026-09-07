import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
// import axios from 'axios';
import axios from '../../services/api';
import reviewService from '../../services/reviewService';
import { escalateReview } from '../../store/slices/reviewSlice';
import ReviewForm from './ReviewForm';
import EmptyState from '../common/EmptyState';
import ErrorHandler from '../ErrorHandler';
import { showNotification } from '../NotificationStack';

const ReviewList = () => {
  const dispatch = useDispatch();
  const { role, username } = useSelector((state) => state.auth || {});

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);
  const [previewContent, setPreviewContent] = useState(null);

  const isDirector = role === 'PROJECT_DIRECTOR';

  const loadReviews = async () => {
    setLoading(true);
    setError(null);
  
    try {
      const data = isDirector
        ? await reviewService.getAllPending()
        : await reviewService.getPending(username);
  
      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load pending reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, [role]);

  const handleEscalate = async (id) => {
    try {
      await dispatch(escalateReview(id)).unwrap();
      showNotification('Review cycle escalated to Project Director.', 'success');
      loadReviews();
    } catch (err) {
      setError(err?.message || 'Failed to escalate review');
    }
  };

  const handleViewPreview = async (versionId) => {
    try {
      const res = await axios.get(`/api/versions/${versionId}`);
      setPreviewContent(res.data?.contentDelta || 'No content preview available.');
    } catch (err) {
      setPreviewContent('Could not fetch content preview.');
    }
  };

  return (
    <div className="review-list-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Quality Reviews</h1>
          <p className="page-subtitle">
            {isDirector
              ? 'Platform-wide pending quality audit cycles'
              : `Pending audits assigned to @${username}`}
          </p>
        </div>
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading reviews...</span>
        </div>
      )}

      {!loading && reviews.length === 0 && (
        <EmptyState
          title="No pending reviews"
          description="All document version submissions have been processed."
        />
      )}

      {!loading && reviews.length > 0 && (
        <div className="review-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Document</th>
                <th>Version</th>
                <th>Assigned Reviewer</th>
                <th>Opened</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r.id}>
                  <td>#{r.id}</td>
                  <td>
                    <strong>{r.documentTitle || `#${r.documentId}`}</strong>
                  </td>
                  <td>
                    <span className="version-number-pill">v{r.versionNumber}</span>
                  </td>
                  <td>@{r.reviewerUsername || 'Unassigned'}</td>
                  <td>{r.openedAt ? new Date(r.openedAt).toLocaleDateString() : 'Recent'}</td>
                  <td>
                    <div className="action-buttons-group">
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        onClick={() => handleViewPreview(r.versionId)}
                      >
                        Preview
                      </button>

                      <button
                        id={`decide-review-${r.id}`}
                        type="button"
                        className="btn-accent btn-sm"
                        onClick={() => setSelectedReview(r)}
                      >
                        Decide
                      </button>

                      <button
                        type="button"
                        className="btn-warning btn-sm"
                        onClick={() => handleEscalate(r.id)}
                      >
                        Escalate
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Content Delta Preview Modal */}
      {previewContent !== null && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Version Content Delta</h2>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close"
                onClick={() => setPreviewContent(null)}
              >
                ×
              </button>
            </div>
            <div className="preview-content-box">
              <pre>{previewContent}</pre>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setPreviewContent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Decision Modal */}
      {selectedReview && (
        <ReviewForm
          reviewCycle={selectedReview}
          onClose={() => setSelectedReview(null)}
          onDecided={loadReviews}
        />
      )}
    </div>
  );
};

export default ReviewList;
