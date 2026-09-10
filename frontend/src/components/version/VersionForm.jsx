import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { saveVersion, fetchVersionHistory } from '../../store/slices/versionSlice';
import { fetchRecentActivity } from '../../store/slices/auditSlice';
import { showNotification } from '../NotificationStack';

export default function VersionForm({ docId, onClose }) {
  const [contentDelta, setContentDelta] = useState('');
  const [commitMessage, setCommitMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const res = await dispatch(
      saveVersion({
        documentId: Number(docId),
        contentDelta: contentDelta.trim() ? contentDelta : 'Manual revision update',
        commitMessage: commitMessage.trim() ? commitMessage : 'Commit new version',
      })
    );

    setSubmitting(false);

    if (!res?.error) {
      showNotification('New version committed successfully.', 'success');
      dispatch(fetchVersionHistory(Number(docId)));
      dispatch(fetchRecentActivity());
      if (onClose) onClose();
    } else {
      showNotification(res.payload || 'Failed to commit version.', 'error');
    }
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
        className="themed-card modal-container"
        style={{
          background: 'var(--card-bg, #0f172a)',
          color: 'var(--text-primary, #f8fafc)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '520px',
          padding: '28px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
          border: '1px solid var(--border-color, #1e293b)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: 'var(--text-primary, #f8fafc)' }}>
            Commit New Version
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              color: 'var(--text-secondary, #94a3b8)',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="version-content"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary, #cbd5e1)', marginBottom: '6px' }}
            >
              Version Content
            </label>
            <textarea
              id="version-content"
              rows="5"
              required
              value={contentDelta}
              onChange={(e) => setContentDelta(e.target.value)}
              placeholder="State additions, modifications, or code delta..."
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid var(--input-border, #334155)',
                background: 'var(--input-bg, #0b0f19)',
                color: 'var(--text-primary, #f8fafc)',
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <label
              htmlFor="version-commit"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary, #cbd5e1)', marginBottom: '6px' }}
            >
              Commit Message (Max 500 chars)
            </label>
            <input
              id="version-commit"
              type="text"
              required
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              placeholder="e.g. Added section 4 API endpoints"
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid var(--input-border, #334155)',
                background: 'var(--input-bg, #0b0f19)',
                color: 'var(--text-primary, #f8fafc)',
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid var(--border-color, #334155)',
                background: 'var(--card-subtle, #1e293b)',
                color: 'var(--text-primary, #f8fafc)',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              id="version-submit"
              type="submit"
              disabled={submitting}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                background: '#4f46e5',
                color: '#ffffff',
                border: 'none',
                fontSize: '14px',
                fontWeight: 600,
                cursor: submitting ? 'not-allowed' : 'pointer',
              }}
            >
              {submitting ? 'Committing...' : 'Commit Version'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}