import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { fetchRecentActivity, fetchDocumentAuditTrail } from '../../store/slices/auditSlice';

export default function AuditLogList() {
  const dispatch = useDispatch();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const docId = queryParams.get('docId');

  const { items, recentActivity } = useSelector((state) => state.audit);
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
      <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 800 }}>System Audit Trail</h1>
      <p style={{ margin: '0 0 24px 0', fontSize: '14px', color: '#64748b' }}>Immutable ledger of lifecycle and role authorization actions.</p>

      <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569' }}>
              <th style={{ padding: '12px 16px' }}>Timestamp</th>
              <th style={{ padding: '12px 16px' }}>Actor</th>
              <th style={{ padding: '12px 16px' }}>Action</th>
              <th style={{ padding: '12px 16px' }}>Target</th>
              <th style={{ padding: '12px 16px' }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 16px', color: '#64748b' }}>{new Date(log.performedAt).toLocaleString()}</td>
                <td style={{ padding: '12px 16px', fontWeight: 600 }}>{log.actorUsername}</td>
                <td style={{ padding: '12px 16px' }}>{log.actionType}</td>
                <td style={{ padding: '12px 16px', color: '#64748b' }}>{log.targetEntity} #{log.targetId}</td>
                <td style={{ padding: '12px 16px' }}>{log.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}