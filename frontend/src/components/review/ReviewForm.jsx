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
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(3, 7, 18, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
    >
      <div
        style={{
          background: '#0f172a',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '460px',
          padding: '28px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
          border: '1px solid #1e293b',
          color: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#f8fafc' }}>
            Conclude Quality Review
          </h3>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#cbd5e1', cursor: 'pointer', fontWeight: 600 }}>
              <input
                type="radio"
                name="decision"
                value="APPROVED"
                checked={decision === 'APPROVED'}
                onChange={() => setDecision('APPROVED')}
                style={{ accentColor: '#10b981', width: '16px', height: '16px' }}
              />
              <span style={{ color: decision === 'APPROVED' ? '#4ade80' : '#94a3b8' }}>✓ Approve</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#cbd5e1', cursor: 'pointer', fontWeight: 600 }}>
              <input
                type="radio"
                name="decision"
                value="REJECTED"
                checked={decision === 'REJECTED'}
                onChange={() => setDecision('REJECTED')}
                style={{ accentColor: '#ef4444', width: '16px', height: '16px' }}
              />
              <span style={{ color: decision === 'REJECTED' ? '#f87171' : '#94a3b8' }}>✕ Reject</span>
            </label>
          </div>

          <div>
            <label htmlFor="review-feedback" style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
              Feedback Notes
            </label>
            <textarea
              id="review-feedback"
              rows="4"
              value={feedbackNotes}
              onChange={(e) => setFeedbackNotes(e.target.value)}
              placeholder="State justification or instructions..."
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#0b0f19',
                color: '#f8fafc',
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#1e293b',
                color: '#f8fafc',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              id="review-submit"
              type="submit"
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                background: decision === 'APPROVED' ? '#4f46e5' : '#dc2626',
                color: '#ffffff',
                border: 'none',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Submit Decision
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}