import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { compareVersions } from '../../store/slices/versionSlice';
import VersionForm from './VersionForm';
import EmptyState from '../common/EmptyState';
import ErrorHandler from '../ErrorHandler';

const VersionList = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.auth || {});

  const query = new URLSearchParams(location.search);
  const docId = query.get('docId');

  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Comparison states
  const [selectedV1, setSelectedV1] = useState('');
  const [selectedV2, setSelectedV2] = useState('');
  const [comparison, setComparison] = useState(null);
  const [comparing, setComparing] = useState(false);

  const isCreator = role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR';

  const loadVersions = async () => {
    if (!docId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`/api/versions/document/${docId}`);
      const list = Array.isArray(res.data) ? res.data : [];
      // Sort descending by version number
      list.sort((a, b) => (b.versionNumber || 0) - (a.versionNumber || 0));
      setVersions(list);

      if (list.length >= 2) {
        setSelectedV1(String(list[1].versionNumber));
        setSelectedV2(String(list[0].versionNumber));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch version history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVersions();
  }, [docId]);

  const handleCompare = async () => {
    if (!selectedV1 || !selectedV2 || selectedV1 === selectedV2) {
      setError('Please select two distinct versions to compare.');
      return;
    }
    setComparing(true);
    setError(null);
    try {
      const res = await axios.get('/api/versions/compare', {
        params: {
          docId: Number(docId),
          v1: Number(selectedV1),
          v2: Number(selectedV2)
        }
      });
      setComparison(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to compare versions');
    } finally {
      setComparing(false);
    }
  };

  return (
    <div className="version-list-container">
      <div className="page-header">
        <div>
          <button
            type="button"
            className="btn-link"
            onClick={() => navigate('/documents')}
          >
            ← Back to Documents
          </button>
          <h1 className="page-title">Version History</h1>
          <p className="page-subtitle">
            {docId ? `Document #${docId} Audit & Revision Trail` : 'Select a document to view history'}
          </p>
        </div>

        {isCreator && docId && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => setIsFormOpen(true)}
          >
            + Save New Version
          </button>
        )}
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      {/* Version Comparison Box */}
      {versions.length >= 2 && (
        <div className="version-compare-card">
          <h3>Compare Version Word Shifts</h3>
          <div className="compare-controls">
            <div className="compare-field">
              <label htmlFor="compare-v1">Base Version (V1)</label>
              <select
                id="compare-v1"
                value={selectedV1}
                onChange={(e) => setSelectedV1(e.target.value)}
                className="form-select"
              >
                {versions.map((v) => (
                  <option key={v.id} value={v.versionNumber}>
                    V{v.versionNumber} — {v.commitMessage?.slice(0, 30)}
                  </option>
                ))}
              </select>
            </div>

            <div className="compare-field">
              <label htmlFor="compare-v2">Compare Version (V2)</label>
              <select
                id="compare-v2"
                value={selectedV2}
                onChange={(e) => setSelectedV2(e.target.value)}
                className="form-select"
              >
                {versions.map((v) => (
                  <option key={v.id} value={v.versionNumber}>
                    V{v.versionNumber} — {v.commitMessage?.slice(0, 30)}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="btn-accent"
              onClick={handleCompare}
              disabled={comparing}
            >
              {comparing ? 'Comparing...' : 'Run Comparison'}
            </button>
          </div>

          {comparison && (
            <div className="comparison-result-box">
              <div className="comparison-metric">
                <span className="metric-title">Word Count Delta</span>
                <span className={`metric-value ${comparison.wordCountDelta >= 0 ? 'delta-positive' : 'delta-negative'}`}>
                  {comparison.wordCountDelta > 0 ? `+${comparison.wordCountDelta}` : comparison.wordCountDelta} words
                </span>
              </div>
              <div className="comparison-metric">
                <span className="metric-title">Percentage Shift</span>
                <span className="metric-value">
                  {typeof comparison.changePercentage === 'number' ? `${comparison.changePercentage.toFixed(1)}%` : `${comparison.changePercentage}%`}
                </span>
              </div>
              {comparison.wordCountA !== undefined && (
                <div className="comparison-metric">
                  <span className="metric-title">V{selectedV1} Words</span>
                  <span className="metric-value">{comparison.wordCountA}</span>
                </div>
              )}
              {comparison.wordCountB !== undefined && (
                <div className="comparison-metric">
                  <span className="metric-title">V{selectedV2} Words</span>
                  <span className="metric-value">{comparison.wordCountB}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading versions...</span>
        </div>
      )}

      {!loading && versions.length === 0 && (
        <EmptyState
          title="No versions recorded"
          description="Save the first version snapshot for this document."
          ctaLabel={isCreator ? '+ Save First Version' : undefined}
          onCta={isCreator ? () => setIsFormOpen(true) : undefined}
        />
      )}

      {!loading && versions.length > 0 && (
        <div className="version-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Version</th>
                <th>Commit Message</th>
                <th>Author</th>
                <th>Status</th>
                <th>Review Decision</th>
                <th>Reviewer</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody>
              {versions.map((ver) => (
                <tr key={ver.id}>
                  <td>
                    <strong className="version-number-pill">v{ver.versionNumber}</strong>
                  </td>
                  <td>{ver.commitMessage}</td>
                  <td>{ver.authorUsername || ver.author?.username || 'Unknown'}</td>
                  <td>
                    <span className={`status-badge status-${ver.versionStatus?.toLowerCase()}`}>
                      {ver.versionStatus}
                    </span>
                  </td>
                  <td>
                    <span className={`decision-badge decision-${ver.reviewDecision?.toLowerCase() || 'pending'}`}>
                      {ver.reviewDecision || 'PENDING'}
                    </span>
                  </td>
                  <td>{ver.reviewerUsername || '-'}</td>
                  <td>{ver.createdAt ? new Date(ver.createdAt).toLocaleString() : 'Recent'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isFormOpen && (
        <VersionForm
          docId={docId}
          onClose={() => setIsFormOpen(false)}
          onSaved={loadVersions}
        />
      )}
    </div>
  );
};

export default VersionList;
