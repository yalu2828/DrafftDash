import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { fetchRecentActivity, fetchDocumentAuditTrail } from '../../store/slices/auditSlice';

export default function AuditLogList() {
  const dispatch = useDispatch();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const docId = queryParams.get('docId');

  const { items, recentActivity } = useSelector((state) => state.audit || {});
  const logs = docId ? items : recentActivity;

  useEffect(() => {
    if (docId) {
      dispatch(fetchDocumentAuditTrail(docId));
    } else {
      dispatch(fetchRecentActivity());
    }
  }, [dispatch, docId]);

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)' }}>
        System Audit Trail
      </h1>
      <p style={{ margin: '0 0 24px 0', fontSize: '14px', color: 'var(--text-secondary)' }}>
        Immutable ledger of lifecycle and role authorization actions.
      </p>

      <div
        style={{
          background: 'var(--card-bg)',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
          overflow: 'hidden',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ background: 'var(--table-header-bg)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
              <th style={{ padding: '14px 18px', fontWeight: 700 }}>Timestamp</th>
              <th style={{ padding: '14px 18px', fontWeight: 700 }}>Actor</th>
              <th style={{ padding: '14px 18px', fontWeight: 700 }}>Action</th>
              <th style={{ padding: '14px 18px', fontWeight: 700 }}>Target</th>
              <th style={{ padding: '14px 18px', fontWeight: 700 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {logs && logs.length > 0 ? (
              logs.map((log) => (
                <tr key={log.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '14px 18px', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                    {new Date(log.performedAt).toLocaleString()}
                  </td>
                  <td style={{ padding: '14px 18px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {log.actorUsername}
                  </td>
                  <td style={{ padding: '14px 18px', color: '#818cf8', fontWeight: 600 }}>
                    {log.actionType}
                  </td>
                  <td style={{ padding: '14px 18px', color: 'var(--text-secondary)' }}>
                    {log.targetEntity} #{log.targetId}
                  </td>
                  <td style={{ padding: '14px 18px', color: 'var(--text-primary)' }}>
                    {log.description}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No audit logs recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}