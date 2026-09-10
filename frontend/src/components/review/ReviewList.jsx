import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPendingReviews, fetchAllPendingReviews, escalateReview } from '../../store/slices/reviewSlice';
import ReviewForm from './ReviewForm';

export default function ReviewList() {
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.auth);
  const { items, loading } = useSelector((state) => state.reviews);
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
      <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 800 }}>Quality Review Cycles</h1>
      <p style={{ margin: '0 0 24px 0', fontSize: '14px', color: '#64748b' }}>Pending formal reviews awaiting verification or escalation.</p>

      {items.length === 0 ? (
        <div style={{ padding: '36px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1', color: '#64748b' }}>
          No pending review cycles at this time.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {items.map((rev) => (
            <div key={rev.id} style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>{rev.documentTitle}</h3>
                <span style={{ fontSize: '12px', background: '#e0e7ff', color: '#4338ca', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 }}>
                  v{rev.versionNumber}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '8px 0 16px 0' }}>Reviewer: <strong>{rev.reviewerUsername}</strong></p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  id={`decide-review-${rev.id}`}
                  onClick={() => setActiveReviewId(rev.id)}
                  style={{ flex: 1, padding: '8px', borderRadius: '6px', background: '#4f46e5', color: '#fff', border: 'none', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}
                >
                  Decide
                </button>
                <button
                  onClick={() => dispatch(escalateReview(rev.id))}
                  style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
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