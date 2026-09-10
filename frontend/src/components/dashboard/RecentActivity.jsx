import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecentActivity } from '../../store/slices/auditSlice';

export default function RecentActivity() {
  const dispatch = useDispatch();
  const { recentActivity } = useSelector((state) => state.audit || {});

  useEffect(() => {
    dispatch(fetchRecentActivity());
  }, [dispatch]);

  const mapActionLabel = (actionType) => {
    switch (actionType) {
      case 'WORKSPACE_CREATED': return 'Workspace created';
      case 'WORKSPACE_ARCHIVED': return 'Workspace archived';
      case 'MEMBER_ADDED': return 'Member invited';
      case 'DOCUMENT_CREATED': return 'Document created';
      case 'DOCUMENT_ARCHIVED': return 'Document archived';
      case 'VERSION_SAVED': return 'Version draft saved';
      case 'VERSION_SUBMITTED': return 'Version submitted';
      case 'VERSION_RETRACTED': return 'Version retracted';
      case 'REVIEW_OPENED': return 'Review cycle opened';
      case 'REVIEW_DECIDED': return 'Review finalized';
      case 'REVIEW_ESCALATED': return 'Review escalated';
      default: return actionType;
    }
  };

  return (
    <div
      style={{
        background: 'var(--card-bg, #0f172a)',
        borderRadius: '12px',
        border: '1px solid var(--border-color, #1e293b)',
        padding: '20px',
        color: 'var(--text-primary, #f8fafc)',
        transition: 'background-color 0.2s ease, border-color 0.2s ease',
      }}
    >
      <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 700, color: 'var(--text-primary, #f8fafc)' }}>
        Recent Platform Activity
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {recentActivity && recentActivity.length > 0 ? (
          recentActivity.slice(0, 8).map((act) => (
            <div
              key={act.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '13px',
                borderBottom: '1px solid var(--border-color, #1e293b)',
                paddingBottom: '8px',
              }}
            >
              <div>
                <strong style={{ color: 'var(--text-primary, #f8fafc)' }}>{act.actorUsername}</strong>
                <span style={{ color: 'var(--text-secondary, #94a3b8)', marginLeft: '6px' }}>
                  {mapActionLabel(act.actionType)}
                </span>
                <div style={{ fontSize: '12px', color: 'var(--text-muted, #64748b)' }}>{act.description}</div>
              </div>
              <span style={{ color: 'var(--text-muted, #64748b)', fontSize: '11px', whiteSpace: 'nowrap' }}>
                {act.performedAt
                  ? new Date(act.performedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : 'Recently'}
              </span>
            </div>
          ))
        ) : (
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary, #94a3b8)' }}>
            No recent activity logged yet.
          </p>
        )}
      </div>
    </div>
  );
}