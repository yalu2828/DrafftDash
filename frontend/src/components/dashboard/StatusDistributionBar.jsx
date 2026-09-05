import React from 'react';

const STATUS_CONFIG = {
  DRAFT: { label: 'Draft', color: 'hsl(38, 92%, 50%)' },
  IN_REVIEW: { label: 'In Review', color: 'hsl(215, 90%, 55%)' },
  APPROVED: { label: 'Approved', color: 'hsl(145, 65%, 45%)' },
  REJECTED: { label: 'Rejected', color: 'hsl(350, 80%, 55%)' },
  ARCHIVED: { label: 'Archived', color: 'hsl(210, 15%, 50%)' }
};

const StatusDistributionBar = ({ documents = [] }) => {
  const counts = {
    DRAFT: 0,
    IN_REVIEW: 0,
    APPROVED: 0,
    REJECTED: 0,
    ARCHIVED: 0
  };

  documents.forEach((d) => {
    if (counts[d.currentStatus] !== undefined) {
      counts[d.currentStatus] += 1;
    }
  });

  const total = documents.length || 1;

  return (
    <div className="status-distribution-widget">
      <div className="distribution-header">
        <h4>Document Status Distribution</h4>
        <span className="distribution-total">{documents.length} Total</span>
      </div>

      <div className="distribution-bar-track">
        {Object.entries(counts).map(([status, count]) => {
          const percent = (count / total) * 100;
          if (count === 0 && documents.length > 0) return null;
          return (
            <div
              key={status}
              className="distribution-bar-segment"
              style={{
                width: documents.length > 0 ? `${percent}%` : '20%',
                backgroundColor: STATUS_CONFIG[status].color
              }}
              title={`${STATUS_CONFIG[status].label}: ${count} (${percent.toFixed(1)}%)`}
            />
          );
        })}
      </div>

      <div className="distribution-legend">
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} className="legend-item">
            <span
              className="legend-dot"
              style={{ backgroundColor: STATUS_CONFIG[status].color }}
            />
            <span className="legend-label">{STATUS_CONFIG[status].label}:</span>
            <span className="legend-count">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusDistributionBar;
