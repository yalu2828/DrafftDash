import React from 'react';

export default function StatusDistributionBar({ documents = [] }) {
  const total = documents.length || 1;
  const counts = {
    DRAFT: documents.filter((d) => d.currentStatus === 'DRAFT').length,
    IN_REVIEW: documents.filter((d) => d.currentStatus === 'IN_REVIEW').length,
    APPROVED: documents.filter((d) => d.currentStatus === 'APPROVED').length,
    REJECTED: documents.filter((d) => d.currentStatus === 'REJECTED').length,
    ARCHIVED: documents.filter((d) => d.currentStatus === 'ARCHIVED').length,
  };

  const colors = {
    DRAFT: '#94a3b8',
    IN_REVIEW: '#f59e0b',
    APPROVED: '#10b981',
    REJECTED: '#ef4444',
    ARCHIVED: '#64748b',
  };

  return (
    <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', margin: '20px 0' }}>
      <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
        Document Status Distribution
      </h4>
      <div style={{ display: 'flex', height: '14px', borderRadius: '8px', overflow: 'hidden', background: '#f1f5f9' }}>
        {Object.entries(counts).map(([status, count]) => {
          const pct = Math.round((count / total) * 100);
          if (pct === 0) return null;
          return (
            <div
              key={status}
              title={`${status}: ${count}`}
              style={{ width: `${pct}%`, background: colors[status], transition: 'width 0.3s ease' }}
            />
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '12px' }}>
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#475569' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: colors[status] }} />
            <span>{status}: <strong>{count}</strong></span>
          </div>
        ))}
      </div>
    </div>
  );
}