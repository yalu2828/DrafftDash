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
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: 'var(--text-primary, #f8fafc)' }}>
            Document Version History
          </h1>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: 'var(--text-secondary, #94a3b8)' }}>
            Document ID: {docId}
          </p>
        </div>
        {(role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR') && (
          <button
            onClick={() => setIsFormOpen(true)}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              background: '#4f46e5',
              color: '#fff',
              border: 'none',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            + Save New Version
          </button>
        )}
      </div>

      {compareResult && (
        <div
          style={{
            background: 'var(--card-bg, #0f172a)',
            border: '1px solid var(--border-color, #334155)',
            borderRadius: '12px',
            padding: '16px 20px',
            marginBottom: '24px',
            color: 'var(--text-primary, #f8fafc)',
          }}
        >
          <h4 style={{ margin: '0 0 8px 0', fontSize: '15px' }}>
            Comparison Result: v{compareResult.versionA.versionNumber} vs v{compareResult.versionB.versionNumber}
          </h4>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary, #cbd5e1)' }}>
            Word Count Delta: <strong style={{ color: '#38bdf8' }}>{compareResult.wordCountDelta}</strong> | Shift:{' '}
            <strong style={{ color: '#38bdf8' }}>{compareResult.changePercentage}%</strong>
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {items && items.length > 0 ? (
          items.map((v) => (
            <div
              key={v.id}
              style={{
                background: 'var(--card-bg, #0f172a)',
                color: 'var(--text-primary, #f8fafc)',
                padding: '20px 24px',
                borderRadius: '12px',
                border: '1px solid var(--border-color, #1e293b)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.4)',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    style={{
                      fontWeight: 800,
                      fontSize: '15px',
                      background: 'rgba(99, 102, 241, 0.2)',
                      color: '#818cf8',
                      padding: '2px 10px',
                      borderRadius: '8px',
                      border: '1px solid rgba(99, 102, 241, 0.4)',
                    }}
                  >
                    v{v.versionNumber}
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary, #f8fafc)' }}>
                    {v.commitMessage || 'Draft version commit'}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary, #94a3b8)', marginTop: '8px' }}>
                  Author: <strong style={{ color: 'var(--text-primary, #cbd5e1)' }}>{v.authorUsername}</strong> | Status:{' '}
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 700,
                      background:
                        v.versionStatus === 'APPROVED'
                          ? 'rgba(22, 163, 74, 0.2)'
                          : v.versionStatus === 'SUBMITTED'
                          ? 'rgba(234, 179, 8, 0.2)'
                          : 'rgba(100, 116, 139, 0.2)',
                      color:
                        v.versionStatus === 'APPROVED'
                          ? '#4ade80'
                          : v.versionStatus === 'SUBMITTED'
                          ? '#fde047'
                          : '#cbd5e1',
                    }}
                  >
                    {v.versionStatus}
                  </span>
                </div>
              </div>

              {items.length > 1 && (
                <button
                  onClick={() => runCompare(items[1].versionNumber, items[0].versionNumber)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color, #334155)',
                    background: 'var(--btn-secondary-bg, #1e293b)',
                    color: 'var(--text-primary, #f8fafc)',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Compare Latest
                </button>
              )}
            </div>
          ))
        ) : (
          <div
            style={{
              padding: '36px',
              textAlign: 'center',
              background: 'var(--card-bg, #0f172a)',
              borderRadius: '12px',
              border: '1px dashed var(--border-color, #334155)',
              color: 'var(--text-secondary, #94a3b8)',
            }}
          >
            No versions logged yet.
          </div>
        )}
      </div>

      {isFormOpen && <VersionForm docId={docId} onClose={() => setIsFormOpen(false)} />}
    </div>
  );
}