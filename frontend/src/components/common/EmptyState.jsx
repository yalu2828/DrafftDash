import React from 'react';

export default function EmptyState({
  icon = '📄',
  title = 'Nothing here yet',
  description = 'No records match your criteria or none have been created.',
  ctaLabel,
  onCta,
}) {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '48px 24px',
        background: '#f8fafc',
        borderRadius: '12px',
        border: '1px dashed #cbd5e1',
        margin: '24px 0',
      }}
    >
      <div style={{ fontSize: '40px', marginBottom: '12px' }}>{icon}</div>
      <h3 style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 600, color: '#1e293b' }}>{title}</h3>
      <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#64748b' }}>{description}</p>
      {ctaLabel && onCta && (
        <button
          onClick={onCta}
          className="btn-primary"
          style={{
            padding: '8px 18px',
            borderRadius: '6px',
            background: '#4f46e5',
            color: '#fff',
            border: 'none',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}