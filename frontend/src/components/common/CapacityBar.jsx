import React from 'react';

export default function CapacityBar({ current = 0, limit = 10 }) {
  const pct = Math.min(100, Math.round((current / (limit || 1)) * 100));
  let statusClass = 'status-safe';
  let barColor = '#10b981';

  if (pct >= 90) {
    statusClass = 'status-critical';
    barColor = '#ef4444';
  } else if (pct >= 70) {
    statusClass = 'status-warning';
    barColor = '#f59e0b';
  }

  return (
    <div style={{ width: '100%', margin: '8px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>
        <span>Capacity: {current} / {limit} members</span>
        <span className={statusClass} style={{ fontWeight: 600 }}>{pct}%</span>
      </div>
      <div style={{ height: '8px', borderRadius: '4px', background: '#e2e8f0', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: barColor, transition: 'width 0.3s ease' }} />
      </div>
    </div>
  );
}