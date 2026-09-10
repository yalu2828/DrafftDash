// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import axios from 'axios';
// import { ArrowLeft, GitCommit, GitCompare, Plus, CheckCircle, Clock } from 'lucide-react';
// import { compareVersions } from '../../store/slices/versionSlice';
// import VersionForm from './VersionForm';
// import EmptyState from '../common/EmptyState';
// import ErrorHandler from '../ErrorHandler';

// const VersionList = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { role } = useSelector((state) => state.auth || {});

//   const query = new URLSearchParams(location.search);
//   const docId = query.get('docId');

//   const [versions, setVersions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [isFormOpen, setIsFormOpen] = useState(false);

//   // Comparison states
//   const [selectedV1, setSelectedV1] = useState('');
//   const [selectedV2, setSelectedV2] = useState('');
//   const [comparison, setComparison] = useState(null);
//   const [comparing, setComparing] = useState(false);

//   const isCreator = role === 'CONTENT_CREATOR';

//   const loadVersions = async () => {
//     if (!docId) {
//       setLoading(false);
//       return;
//     }
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await axios.get(`/api/versions/document/${docId}`);
//       const raw = Array.isArray(res.data) ? res.data : [];
//       const seen = new Set();
//       const list = [];
//       for (const v of raw) {
//         const key = v.id || v.versionNumber;
//         if (!seen.has(key)) {
//           seen.add(key);
//           list.push(v);
//         }
//       }
//       list.sort((a, b) => (b.versionNumber || 0) - (a.versionNumber || 0));
//       setVersions(list);

//       if (list.length >= 2) {
//         setSelectedV1(String(list[1].versionNumber));
//         setSelectedV2(String(list[0].versionNumber));
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to fetch version history');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadVersions();
//   }, [docId]);

//   const handleCompare = async () => {
//     if (!selectedV1 || !selectedV2 || selectedV1 === selectedV2) {
//       setError('Please select two distinct versions to compare.');
//       return;
//     }
//     setComparing(true);
//     setError(null);
//     try {
//       const res = await axios.get('/api/versions/compare', {
//         params: {
//           docId: Number(docId),
//           v1: Number(selectedV1),
//           v2: Number(selectedV2)
//         }
//       });
//       setComparison(res.data);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to compare versions');
//     } finally {
//       setComparing(false);
//     }
//   };

//   return (
//     <div className="version-list-container">
//       <div className="page-header">
//         <div>
//           <button
//             type="button"
//             className="btn-link"
//             onClick={() => navigate('/documents')}
//           >
//             <ArrowLeft size={16} /> Back to Documents
//           </button>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.5rem' }}>
//             <div className="logo-badge" style={{ width: '44px', height: '44px', fontSize: '1.25rem', margin: 0 }}>
//               <GitCommit size={24} />
//             </div>
//             <div>
//               <h1 className="page-title" style={{ margin: 0, fontSize: '1.85rem' }}>Version History</h1>
//               <p className="page-subtitle" style={{ margin: '0.2rem 0 0' }}>
//                 {docId ? `Document #${docId} Audit & Revision Trail` : 'Select a document to view history'}
//               </p>
//             </div>
//           </div>
//         </div>

//         {isCreator && docId && (
//           <button
//             type="button"
//             className="btn-primary"
//             onClick={() => setIsFormOpen(true)}
//           >
//             <Plus size={18} /> Save New Version
//           </button>
//         )}
//       </div>

//       <ErrorHandler message={error} onDismiss={() => setError(null)} />

//       {/* Version Comparison Box */}
//       {versions.length >= 2 && (
//         <div className="content-card" style={{ marginBottom: '2rem' }}>
//           <div className="card-header-clean">
//             <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
//               <GitCompare size={20} color="#06b6d4" />
//               <h3 style={{ margin: 0 }}>Compare Version Word Shifts</h3>
//             </div>
//             <span className="role-tag" style={{ color: '#67e8f9', borderColor: 'rgba(6,182,212,0.3)' }}>
//               Analytical Diff
//             </span>
//           </div>

//           <div className="compare-controls" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
//             <div className="compare-field" style={{ flex: 1, minWidth: '220px' }}>
//               <label htmlFor="compare-v1" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
//                 Base Version (V1)
//               </label>
//               <select
//                 id="compare-v1"
//                 value={selectedV1}
//                 onChange={(e) => setSelectedV1(e.target.value)}
//                 className="form-select"
//               >
//                 {versions.map((v) => (
//                   <option key={v.id} value={v.versionNumber}>
//                     V{v.versionNumber} — {v.commitMessage?.slice(0, 30)}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="compare-field" style={{ flex: 1, minWidth: '220px' }}>
//               <label htmlFor="compare-v2" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
//                 Compare Version (V2)
//               </label>
//               <select
//                 id="compare-v2"
//                 value={selectedV2}
//                 onChange={(e) => setSelectedV2(e.target.value)}
//                 className="form-select"
//               >
//                 {versions.map((v) => (
//                   <option key={v.id} value={v.versionNumber}>
//                     V{v.versionNumber} — {v.commitMessage?.slice(0, 30)}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <button
//               type="button"
//               className="btn-accent"
//               onClick={handleCompare}
//               disabled={comparing}
//               style={{ height: '42px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
//             >
//               <GitCompare size={16} />
//               {comparing ? 'Comparing...' : 'Run Comparison'}
//             </button>
//           </div>

//           {comparison && (
//             <div className="comparison-result-box" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', background: 'rgba(15,23,42,0.8)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
//               <div className="comparison-metric">
//                 <span className="metric-title" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Word Count Delta</span>
//                 <span className={`metric-value ${comparison.wordCountDelta >= 0 ? 'delta-positive' : 'delta-negative'}`} style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: comparison.wordCountDelta >= 0 ? '#34d399' : '#f87171' }}>
//                   {comparison.wordCountDelta > 0 ? `+${comparison.wordCountDelta}` : comparison.wordCountDelta} words
//                 </span>
//               </div>
//               <div className="comparison-metric">
//                 <span className="metric-title" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Percentage Shift</span>
//                 <span className="metric-value" style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#a5b4fc' }}>
//                   {typeof comparison.changePercentage === 'number' ? `${comparison.changePercentage.toFixed(1)}%` : `${comparison.changePercentage}%`}
//                 </span>
//               </div>
//               {comparison.wordCountA !== undefined && (
//                 <div className="comparison-metric">
//                   <span className="metric-title" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>V{selectedV1} Words</span>
//                   <span className="metric-value" style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{comparison.wordCountA}</span>
//                 </div>
//               )}
//               {comparison.wordCountB !== undefined && (
//                 <div className="comparison-metric">
//                   <span className="metric-title" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>V{selectedV2} Words</span>
//                   <span className="metric-value" style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{comparison.wordCountB}</span>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       )}

//       {loading && (
//         <div className="loading-state">
//           <div className="spinner" />
//           <span>Loading versions...</span>
//         </div>
//       )}

//       {!loading && versions.length === 0 && (
//         <EmptyState
//           title="No versions recorded"
//           description="Save the first version snapshot for this document."
//           ctaLabel={isCreator ? '+ Save First Version' : undefined}
//           onCta={isCreator ? () => setIsFormOpen(true) : undefined}
//         />
//       )}

//       {!loading && versions.length > 0 && (
//         <div className="content-card" style={{ padding: 0, overflow: 'hidden' }}>
//           <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
//             <thead>
//               <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-subtle)' }}>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Version</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Commit Message</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Author</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Review Decision</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reviewer</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Created At</th>
//               </tr>
//             </thead>
//             <tbody>
//               {versions.map((ver) => (
//                 <tr key={ver.id} style={{ borderBottom: '1px solid var(--border-subtle)', transition: 'background 0.2s' }}>
//                   <td style={{ padding: '1rem 1.25rem' }}>
//                     <strong className="version-number-pill">v{ver.versionNumber}</strong>
//                   </td>
//                   <td style={{ padding: '1rem 1.25rem', fontWeight: 500 }}>{ver.commitMessage}</td>
//                   <td style={{ padding: '1rem 1.25rem', color: 'var(--text-secondary)' }}>@{ver.authorUsername || ver.author?.username || 'Unknown'}</td>
//                   <td style={{ padding: '1rem 1.25rem' }}>
//                     <span className={`status-badge status-${ver.versionStatus?.toLowerCase()}`}>
//                       {ver.versionStatus}
//                     </span>
//                   </td>
//                   <td style={{ padding: '1rem 1.25rem' }}>
//                     <span className={`status-badge status-${ver.reviewDecision?.toLowerCase() || 'draft'}`}>
//                       {ver.reviewDecision || 'PENDING'}
//                     </span>
//                   </td>
//                   <td style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)' }}>{ver.reviewerUsername ? `@${ver.reviewerUsername}` : '-'}</td>
//                   <td style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
//                     {ver.createdAt ? new Date(ver.createdAt).toLocaleString() : 'Recent'}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {isFormOpen && (
//         <VersionForm
//           docId={docId}
//           onClose={() => setIsFormOpen(false)}
//           onSaved={loadVersions}
//         />
//       )}
//     </div>
//   );
// };

// export default VersionList;


import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { ArrowLeft, GitCommit, GitCompare, Plus, CheckCircle, Clock } from 'lucide-react';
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

  const isCreator = role === 'CONTENT_CREATOR';

  const loadVersions = async () => {
    if (!docId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`/api/versions/document/${docId}`);
      const raw = Array.isArray(res.data) ? res.data : [];
      const seen = new Set();
      const list = [];
      for (const v of raw) {
        const key = v.id || v.versionNumber;
        if (!seen.has(key)) {
          seen.add(key);
          list.push(v);
        }
      }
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
            <ArrowLeft size={16} /> Back to Documents
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.5rem' }}>
            <div className="logo-badge" style={{ width: '44px', height: '44px', fontSize: '1.25rem', margin: 0 }}>
              <GitCommit size={24} />
            </div>
            <div>
              <h1 className="page-title" style={{ margin: 0, fontSize: '1.85rem' }}>Version History</h1>
              <p className="page-subtitle" style={{ margin: '0.2rem 0 0' }}>
                {docId ? `Document #${docId} Audit & Revision Trail` : 'Select a document to view history'}
              </p>
            </div>
          </div>
        </div>

        {isCreator && docId && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => setIsFormOpen(true)}
          >
            <Plus size={18} /> Save New Version
          </button>
        )}
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      {/* Version Comparison Box */}
      {versions.length >= 2 && (
        <div className="content-card" style={{ marginBottom: '2rem' }}>
          <div className="card-header-clean">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <GitCompare size={20} color="#06b6d4" />
              <h3 style={{ margin: 0 }}>Compare Version Word Shifts</h3>
            </div>
            <span className="role-tag" style={{ color: '#67e8f9', borderColor: 'rgba(6,182,212,0.3)' }}>
              Analytical Diff
            </span>
          </div>

          <div className="compare-controls" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <div className="compare-field" style={{ flex: 1, minWidth: '220px' }}>
              <label htmlFor="compare-v1" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                Base Version (V1)
              </label>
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

            <div className="compare-field" style={{ flex: 1, minWidth: '220px' }}>
              <label htmlFor="compare-v2" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                Compare Version (V2)
              </label>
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
              style={{ height: '42px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <GitCompare size={16} />
              {comparing ? 'Comparing...' : 'Run Comparison'}
            </button>
          </div>

          {comparison && (
            <div className="comparison-result-box" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', background: 'rgba(15,23,42,0.8)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
              <div className="comparison-metric">
                <span className="metric-title" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Word Count Delta</span>
                <span className={`metric-value ${comparison.wordCountDelta >= 0 ? 'delta-positive' : 'delta-negative'}`} style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: comparison.wordCountDelta >= 0 ? '#34d399' : '#f87171' }}>
                  {comparison.wordCountDelta > 0 ? `+${comparison.wordCountDelta}` : comparison.wordCountDelta} words
                </span>
              </div>
              <div className="comparison-metric">
                <span className="metric-title" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Percentage Shift</span>
                <span className="metric-value" style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#a5b4fc' }}>
                  {typeof comparison.changePercentage === 'number' ? `${comparison.changePercentage.toFixed(1)}%` : `${comparison.changePercentage}%`}
                </span>
              </div>
              {comparison.wordCountA !== undefined && (
                <div className="comparison-metric">
                  <span className="metric-title" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>V{selectedV1} Words</span>
                  <span className="metric-value" style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{comparison.wordCountA}</span>
                </div>
              )}
              {comparison.wordCountB !== undefined && (
                <div className="comparison-metric">
                  <span className="metric-title" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>V{selectedV2} Words</span>
                  <span className="metric-value" style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{comparison.wordCountB}</span>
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
        <div className="content-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Version</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Commit Message</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Author</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Review Decision</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reviewer</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Created At</th>
              </tr>
            </thead>
            <tbody>
              {versions.map((ver) => (
                <tr key={ver.id} style={{ borderBottom: '1px solid var(--border-subtle)', transition: 'background 0.2s' }}>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <strong className="version-number-pill">v{ver.versionNumber}</strong>
                  </td>
                  <td style={{ padding: '1rem 1.25rem', fontWeight: 500 }}>{ver.commitMessage}</td>
                  <td style={{ padding: '1rem 1.25rem', color: 'var(--text-secondary)' }}>@{ver.authorUsername || ver.author?.username || 'Unknown'}</td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <span className={`status-badge status-${ver.versionStatus?.toLowerCase()}`}>
                      {ver.versionStatus}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <span className={`status-badge status-${ver.reviewDecision?.toLowerCase() || 'draft'}`}>
                      {ver.reviewDecision || 'PENDING'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)' }}>{ver.reviewerUsername ? `@${ver.reviewerUsername}` : '-'}</td>
                  <td style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {ver.createdAt ? new Date(ver.createdAt).toLocaleString() : 'Recent'}
                  </td>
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