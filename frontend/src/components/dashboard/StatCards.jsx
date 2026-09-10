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
    { label: 'Drafts', count: draftDocs, color: '#64748b' },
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
            background: '#ffffff',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            borderLeft: `4px solid ${card.color}`,
            padding: '16px 20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
        >
          <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 600 }}>{card.label}</span>
          <div style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>{card.count}</div>
        </div>
      ))}
    </div>
  );
}