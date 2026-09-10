import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { submitReviewDecision } from '../../store/slices/reviewSlice';
import { showNotification } from '../NotificationStack';

export default function ReviewForm({ reviewId, onClose }) {
  const [decision, setDecision] = useState('APPROVED');
  const [feedbackNotes, setFeedbackNotes] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (decision === 'REJECTED' && !feedbackNotes.trim()) {
      showNotification('Feedback notes are required when rejecting.', 'error');
      return;
    }
    await dispatch(submitReviewDecision({ id: reviewId, dto: { decision, feedbackNotes } }));
    showNotification(`Review marked as ${decision}`, 'success');
    if (onClose) onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <div style={{ background: '#fff', borderRadius: '16px', width: '100%', maxWidth: '440px', padding: '24px' }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 700 }}>Conclude Quality Review</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', cursor: 'pointer' }}>
              <input type="radio" name="decision" value="APPROVED" checked={decision === 'APPROVED'} onChange={() => setDecision('APPROVED')} />
              ✓ Approve
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', cursor: 'pointer' }}>
              <input type="radio" name="decision" value="REJECTED" checked={decision === 'REJECTED'} onChange={() => setDecision('REJECTED')} />
              ✕ Reject
            </label>
          </div>
          <div>
            <label htmlFor="review-feedback" style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Feedback Notes</label>
            <textarea id="review-feedback" rows="4" value={feedbackNotes} onChange={(e) => setFeedbackNotes(e.target.value)} placeholder="State justification or instructions..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
            <button type="button" onClick={onClose} style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>Cancel</button>
            <button id="review-submit" type="submit" style={{ padding: '8px 16px', borderRadius: '6px', background: '#4f46e5', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}>Submit Decision</button>
          </div>
        </form>
      </div>
    </div>
  );
}