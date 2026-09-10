import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchVersionHistory, compareVersions } from '../../store/slices/versionSlice';
import { fetchDocuments } from '../../store/slices/documentSlice';
import VersionForm from './VersionForm';

export default function VersionList() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const urlDocId = queryParams.get('docId');

  const { role } = useSelector((state) => state.auth);
  const { items, compareResult } = useSelector((state) => state.versions);
  const documents = useSelector((state) => state.documents?.items || []);

  const [activeDocId, setActiveDocId] = useState(urlDocId || null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchDocuments());
  }, [dispatch]);

  // If no docId query param, default to the latest document created
  useEffect(() => {
    if (urlDocId) {
      setActiveDocId(urlDocId);
    } else if (documents.length > 0 && !activeDocId) {
      setActiveDocId(String(documents[0].id));
    }
  }, [urlDocId, documents, activeDocId]);

  useEffect(() => {
    if (activeDocId) {
      dispatch(fetchVersionHistory(Number(activeDocId)));
    }
  }, [dispatch, activeDocId]);

  const handleDocChange = (newId) => {
    setActiveDocId(newId);
    navigate(`/versions?docId=${newId}`);
  };

  const runCompare = (v1, v2) => {
    if (activeDocId) {
      dispatch(compareVersions({ docId: Number(activeDocId), v1, v2 }));
    }
  };

  const activeDoc = documents.find((d) => String(d.id) === String(activeDocId));

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)' }}>
            Document Version History
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Document: <strong style={{ color: 'var(--text-primary)' }}>{activeDoc?.title || `ID #${activeDocId || 'N/A'}`}</strong>
            </span>
            {documents.length > 1 && (
              <select
                value={activeDocId || ''}
                onChange={(e) => handleDocChange(e.target.value)}
                style={{
                  padding: '4px 8px',
                  borderRadius: '6px',
                  border: '1px solid var(--input-border)',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                }}
              >
                {documents.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title} (ID #{d.id})
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {(role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR') && activeDocId && (
          <button
            onClick={() => setIsFormOpen(true)}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              background: '#4f46e5',
              color: '#ffffff',
              border: 'none',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            + Save New Version
          </button>
        )}
      </div>

      {compareResult && (
        <div
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            padding: '16px 20px',
            marginBottom: '24px',
            color: 'var(--text-primary)',
          }}
        >
          <h4 style={{ margin: '0 0 8px 0', fontSize: '15px' }}>
            Comparison Result: v{compareResult.versionA?.versionNumber} vs v{compareResult.versionB?.versionNumber}
          </h4>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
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
                background: 'var(--card-bg)',
                color: 'var(--text-primary)',
                padding: '20px 24px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    style={{
                      fontWeight: 800,
                      fontSize: '14px',
                      background: 'rgba(99, 102, 241, 0.2)',
                      color: '#818cf8',
                      padding: '3px 10px',
                      borderRadius: '8px',
                      border: '1px solid rgba(99, 102, 241, 0.4)',
                    }}
                  >
                    v{v.versionNumber}
                  </span>
                  <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {v.commitMessage || 'Version Commit'}
                  </span>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                  Author: <strong style={{ color: 'var(--text-primary)' }}>{v.authorUsername}</strong> | Status:{' '}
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
                    border: '1px solid var(--border-color)',
                    background: 'var(--card-subtle)',
                    color: 'var(--text-primary)',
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
              background: 'var(--card-bg)',
              borderRadius: '12px',
              border: '1px dashed var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            No versions found for this document.
          </div>
        )}
      </div>

      {isFormOpen && activeDocId && <VersionForm docId={activeDocId} onClose={() => setIsFormOpen(false)} />}
    </div>
  );
}