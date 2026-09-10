import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPendingReviews, fetchAllPendingReviews, escalateReview } from '../../store/slices/reviewSlice';
import ReviewForm from './ReviewForm';

export default function ReviewList() {
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.auth || {});
  const { items = [], loading } = useSelector((state) => state.reviews || {});
  const [activeReviewId, setActiveReviewId] = useState(null);

  useEffect(() => {
    if (role === 'PROJECT_DIRECTOR') {
      dispatch(fetchAllPendingReviews());
    } else {
      dispatch(fetchPendingReviews());
    }
  }, [dispatch, role]);

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)' }}>
        Quality Review Cycles
      </h1>
      <p style={{ margin: '0 0 24px 0', fontSize: '14px', color: 'var(--text-secondary)' }}>
        Pending formal reviews awaiting verification or escalation.
      </p>

      {items.length === 0 ? (
        <div
          style={{
            padding: '48px 24px',
            textAlign: 'center',
            background: 'var(--card-bg)',
            borderRadius: '16px',
            border: '1px dashed var(--border-color)',
            color: 'var(--text-secondary)',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📋</div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>
            No pending review cycles at this time.
          </div>
          <div style={{ fontSize: '13px', marginTop: '4px', color: 'var(--text-secondary)' }}>
            All submitted document versions have been evaluated or none are waiting in the queue.
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {items.map((rev) => (
            <div
              key={rev.id}
              style={{
                background: 'var(--card-bg)',
                borderRadius: '14px',
                border: '1px solid var(--border-color)',
                padding: '22px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {rev.documentTitle}
                  </h3>
                  <span
                    style={{
                      fontSize: '11px',
                      background: 'rgba(99, 102, 241, 0.15)',
                      color: '#818cf8',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontWeight: 700,
                    }}
                  >
                    v{rev.versionNumber}
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '10px 0 18px 0' }}>
                  Assigned Reviewer: <strong style={{ color: 'var(--text-primary)' }}>{rev.reviewerUsername}</strong>
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid var(--border-color)', paddingTop: '14px' }}>
                <button
                  id={`decide-review-${rev.id}`}
                  onClick={() => setActiveReviewId(rev.id)}
                  style={{
                    flex: 1,
                    padding: '8px 14px',
                    borderRadius: '8px',
                    background: '#4f46e5',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 600,
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  Decide
                </button>
                <button
                  onClick={() => dispatch(escalateReview(rev.id))}
                  style={{
                    flex: 1,
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--card-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Escalate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeReviewId && <ReviewForm reviewId={activeReviewId} onClose={() => setActiveReviewId(null)} />}
    </div>
  );
}