import React from 'react';
import { useSelector } from 'react-redux';

const StatCards = () => {
  const workspaces = useSelector((state) => state.workspaces?.items || []);
  const documents = useSelector((state) => state.documents?.items || []);
  const reviews = useSelector((state) => state.reviews?.items || []);

  const activeWorkspacesCount = workspaces.filter((w) => w.status !== 'ARCHIVED').length;
  const totalDocsCount = documents.length;
  const draftDocsCount = documents.filter((d) => d.currentStatus === 'DRAFT').length;
  const inReviewDocsCount = documents.filter((d) => d.currentStatus === 'IN_REVIEW').length;
  const approvedDocsCount = documents.filter((d) => d.currentStatus === 'APPROVED').length;
  const pendingReviewsCount = reviews.length;

  const cards = [
    {
      title: 'Active Workspaces',
      count: activeWorkspacesCount,
      accentClass: 'accent-card-blue'
    },
    {
      title: 'Total Documents',
      count: totalDocsCount,
      accentClass: 'accent-card-indigo'
    },
    {
      title: 'Draft Documents',
      count: draftDocsCount,
      accentClass: 'accent-card-amber'
    },
    {
      title: 'Under Review',
      count: inReviewDocsCount,
      accentClass: 'accent-card-purple'
    },
    {
      title: 'Approved Documents',
      count: approvedDocsCount,
      accentClass: 'accent-card-emerald'
    },
    {
      title: 'Pending Reviews',
      count: pendingReviewsCount,
      accentClass: 'accent-card-rose'
    }
  ];

  return (
    <div className="stat-cards-grid">
      {cards.map((card) => (
        <div key={card.title} className={`stat-card-widget ${card.accentClass}`}>
          <span className="stat-card-title">{card.title}</span>
          <span className="stat-card-number">{card.count}</span>
        </div>
      ))}
    </div>
  );
};

export default StatCards;
