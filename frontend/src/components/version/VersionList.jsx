import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { fetchVersionHistory, compareVersions } from '../../store/slices/versionSlice';
import VersionForm from './VersionForm';

export default function VersionList() {
  const dispatch = useDispatch();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const docId = queryParams.get('docId') || 1;

  const { role } = useSelector((state) => state.auth);
  const { items, compareResult } = useSelector((state) => state.versions);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    if (docId) dispatch(fetchVersionHistory(docId));
  }, [dispatch, docId]);

  const runCompare = (v1, v2) => {
    dispatch(compareVersions({ docId, v1, v2 }));
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>Document Version History</h1>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>Document ID: {docId}</p>
        </div>
        {(role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR') && (
          <button
            onClick={() => setIsFormOpen(true)}
            style={{ padding: '10px 18px', borderRadius: '8px', background: '#4f46e5', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}
          >
            + Save New Version
          </button>
        )}
      </div>

      {compareResult && (
        <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
          <h4 style={{ margin: '0 0 8px 0' }}>Comparison Result: v{compareResult.versionA.versionNumber} vs v{compareResult.versionB.versionNumber}</h4>
          <p style={{ margin: 0, fontSize: '14px' }}>
            Word Count Delta: <strong>{compareResult.wordCountDelta}</strong> | Shift: <strong>{compareResult.changePercentage}%</strong>
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {items.map((v) => (
          <div key={v.id} style={{ background: '#fff', padding: '16px 20px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontWeight: 700, fontSize: '15px' }}>v{v.versionNumber}</span>
              <span style={{ marginLeft: '12px', fontSize: '13px', color: '#64748b' }}>{v.commitMessage || 'Draft save'}</span>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>Author: {v.authorUsername} | Status: {v.versionStatus}</div>
            </div>
            {items.length > 1 && (
              <button
                onClick={() => runCompare(items[1].versionNumber, items[0].versionNumber)}
                style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer', fontSize: '12px', fontWeight: 600 }}
              >
                Compare Latest
              </button>
            )}
          </div>
        ))}
      </div>

      {isFormOpen && <VersionForm docId={docId} onClose={() => setIsFormOpen(false)} />}
    </div>
  );
}