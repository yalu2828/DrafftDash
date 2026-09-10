import React from 'react';

export default function StatCards({ workspaces = [], documents = [], reviews = [] }) {
  const activeWorkspaces = workspaces.filter((w) => w.status === 'ACTIVE').length;
  const totalDocs = documents.length;
  const draftDocs = documents.filter((d) => d.currentStatus === 'DRAFT').length;
  const inReviewDocs = documents.filter((d) => d.currentStatus === 'IN_REVIEW').length;
  const approvedDocs = documents.filter((d) => d.currentStatus === 'APPROVED').length;
  const pendingReviews = reviews.filter((r) => r.decision === 'PENDING').length;

  const cards = [
    { label: 'Active Workspaces', count: activeWorkspaces, color: '#4f46e5' },
    { label: 'Total Documents', count: totalDocs, color: '#0ea5e9' },
    { label: 'Drafts', count: draftDocs, color: '#94a3b8' },
    { label: 'Under Review', count: inReviewDocs, color: '#f59e0b' },
    { label: 'Approved', count: approvedDocs, color: '#10b981' },
    { label: 'Pending Reviews', count: pendingReviews, color: '#ec4899' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', margin: '24px 0' }}>
      {cards.map((card, idx) => (
        <div
          key={idx}
          style={{
            backgroundColor: 'var(--card-bg, #0f172a)',
            borderRadius: '12px',
            border: '1px solid var(--border-color, #1e293b)',
            borderLeft: `4px solid ${card.color}`,
            padding: '16px 20px',
            boxShadow: 'var(--card-shadow, 0 4px 6px -1px rgba(0, 0, 0, 0.1))',
            transition: 'background-color 0.2s ease, border-color 0.2s ease',
          }}
        >
          <span style={{ fontSize: '13px', color: 'var(--text-secondary, #94a3b8)', fontWeight: 600 }}>
            {card.label}
          </span>
          <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--text-primary, #f8fafc)', marginTop: '6px' }}>
            {card.count}
          </div>
        </div>
      ))}
    </div>
  );
}