import React from 'react';

export default function ErrorHandler({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      className="error-handler-banner"
      style={{
        background: '#fef2f2',
        border: '1px solid #f87171',
        color: '#991b1b',
        padding: '12px 16px',
        borderRadius: '8px',
        margin: '12px 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>⚠️</span>
        <span style={{ fontWeight: 500 }}>{message}</span>
      </div>
      {onDismiss && (
        <button
          className="error-dismiss"
          aria-label="Dismiss error"
          onClick={onDismiss}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: '#991b1b' }}
        >
          ×
        </button>
      )}
    </div>
  );
}