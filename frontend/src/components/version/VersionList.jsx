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

  const { role } = useSelector((state) => state.auth || {});
  const { items = [], compareResult } = useSelector((state) => state.versions || {});
  const documents = useSelector((state) => state.documents?.items || []);

  const [activeDocId, setActiveDocId] = useState(urlDocId || null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [expandedVersionId, setExpandedVersionId] = useState(null);

  useEffect(() => {
    dispatch(fetchDocuments());
  }, [dispatch]);

  // Synchronize target document for version retrieval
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
    if (navigate) navigate(`/versions?docId=${newId}`);
  };

  const runCompare = (v1, v2) => {
    if (activeDocId) {
      dispatch(compareVersions({ docId: Number(activeDocId), v1: Number(v1), v2: Number(v2) }));
    }
  };

  const toggleExpand = (id) => {
    setExpandedVersionId((prev) => (prev === id ? null : id));
  };

  const activeDoc = documents.find((d) => String(d.id) === String(activeDocId));
  const latestVersion = items && items.length > 0 ? items[0] : null;

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: 'var(--text-primary, #f8fafc)' }}>
            Document Version History
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary, #94a3b8)' }}>
              Document: <strong style={{ color: 'var(--text-primary, #f8fafc)' }}>{activeDoc?.title || `ID #${activeDocId || 'N/A'}`}</strong>
            </span>
            {documents.length > 1 && (
              <select
                value={activeDocId || ''}
                onChange={(e) => handleDocChange(e.target.value)}
                style={{
                  padding: '4px 8px',
                  borderRadius: '6px',
                  border: '1px solid var(--input-border, #334155)',
                  background: 'var(--card-bg, #0f172a)',
                  color: 'var(--text-primary, #f8fafc)',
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
            background: 'var(--card-bg, #0f172a)',
            border: '1px solid var(--border-color, #1e293b)',
            borderRadius: '12px',
            padding: '16px 20px',
            marginBottom: '24px',
            color: 'var(--text-primary, #f8fafc)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ margin: 0, fontSize: '15px' }}>
              Comparison Result: v{compareResult.versionA?.versionNumber ?? compareResult.v1 ?? 'A'} vs v
              {compareResult.versionB?.versionNumber ?? compareResult.v2 ?? 'B'}
            </h4>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary, #94a3b8)' }}>
              Total words: {compareResult.versionB?.wordCount ?? 'N/A'}
            </span>
          </div>
          <p style={{ margin: '8px 0 0 0', fontSize: '14px', color: 'var(--text-secondary, #94a3b8)' }}>
            Word Count Delta: <strong style={{ color: '#38bdf8' }}>{compareResult.wordCountDelta}</strong> | Shift:{' '}
            <strong style={{ color: '#38bdf8' }}>{compareResult.changePercentage}%</strong>
          </p>
          {compareResult.diffSummary && (
            <div
              style={{
                marginTop: '12px',
                padding: '10px 14px',
                background: 'var(--input-bg, #0b0f19)',
                borderRadius: '8px',
                fontSize: '12px',
                fontFamily: 'monospace',
                color: 'var(--text-primary, #f8fafc)',
              }}
            >
              {compareResult.diffSummary}
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {items && items.length > 0 ? (
          items.map((v) => {
            const isExpanded = expandedVersionId === v.id;
            const isTopVersion = latestVersion && latestVersion.id === v.id;

            return (
              <div
                key={v.id}
                style={{
                  background: 'var(--card-bg, #0f172a)',
                  color: 'var(--text-primary, #f8fafc)',
                  padding: '20px 24px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color, #1e293b)',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  transition: 'background-color 0.2s ease, border-color 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: '14px',
                          background: 'rgba(99, 102, 241, 0.15)',
                          color: '#818cf8',
                          padding: '3px 10px',
                          borderRadius: '8px',
                          border: '1px solid rgba(99, 102, 241, 0.3)',
                        }}
                      >
                        v{v.versionNumber}
                      </span>
                      <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary, #f8fafc)' }}>
                        {v.commitMessage || 'Version Commit'}
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary, #94a3b8)', marginTop: '8px' }}>
                      Author: <strong style={{ color: 'var(--text-primary, #e2e8f0)' }}>{v.authorUsername}</strong> | Status:{' '}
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
                              : v.versionStatus === 'REJECTED'
                              ? 'rgba(239, 68, 68, 0.2)'
                              : 'rgba(100, 116, 139, 0.2)',
                          color:
                            v.versionStatus === 'APPROVED'
                              ? '#4ade80'
                              : v.versionStatus === 'SUBMITTED'
                              ? '#fde047'
                              : v.versionStatus === 'REJECTED'
                              ? '#f87171'
                              : '#cbd5e1',
                        }}
                      >
                        {v.versionStatus}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button
                      type="button"
                      onClick={() => toggleExpand(v.id)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color, #334155)',
                        background: isExpanded ? 'rgba(99, 102, 241, 0.15)' : 'var(--card-subtle, #1e293b)',
                        color: 'var(--text-primary, #f8fafc)',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: 600,
                      }}
                    >
                      {isExpanded ? 'Hide Content' : 'View Content'}
                    </button>

                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (isTopVersion) {
                            runCompare(items[1].versionNumber, latestVersion.versionNumber);
                          } else {
                            runCompare(v.versionNumber, latestVersion.versionNumber);
                          }
                        }}
                        style={{
                          padding: '8px 14px',
                          borderRadius: '8px',
                          border: '1px solid var(--border-color, #334155)',
                          background: 'var(--card-subtle, #1e293b)',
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
                </div>

                {isExpanded && (
                  <div
                    style={{
                      marginTop: '16px',
                      padding: '16px',
                      background: 'var(--input-bg, #0b0f19)',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color, #1e293b)',
                      color: 'var(--text-primary, #f8fafc)',
                      fontSize: '13px',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}
                  >
                    <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted, #64748b)', marginBottom: '8px' }}>
                      Version Text & Modifications
                    </div>
                    {v.contentDelta || <em>No text delta logged for this version commit.</em>}
                  </div>
                )}
              </div>
            );
          })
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
            No versions found for this document.
          </div>
        )}
      </div>

      {isFormOpen && activeDocId && <VersionForm docId={activeDocId} onClose={() => setIsFormOpen(false)} />}
    </div>
  );
}