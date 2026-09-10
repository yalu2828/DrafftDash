// import React, { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import axios from 'axios';
// import { CheckCircle2, XCircle, AlertTriangle, Eye, ArrowUpRight, ShieldAlert, Sparkles, Scale } from 'lucide-react';
// import { escalateReview } from '../../store/slices/reviewSlice';
// import ReviewForm from './ReviewForm';
// import EmptyState from '../common/EmptyState';
// import ErrorHandler from '../ErrorHandler';
// import { showNotification } from '../NotificationStack';

// const ReviewList = () => {
//   const dispatch = useDispatch();
//   const { role, username } = useSelector((state) => state.auth || {});

//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedReview, setSelectedReview] = useState(null);
//   const [previewContent, setPreviewContent] = useState(null);

//   const isDirector = role === 'PROJECT_DIRECTOR';

//   const loadReviews = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const url = isDirector ? '/api/reviews/all-pending' : '/api/reviews/pending';
//       const res = await axios.get(url);
//       const raw = Array.isArray(res.data) ? res.data : [];
//       const seen = new Set();
//       const unique = [];
//       for (const item of raw) {
//         const key = item.id ? `id-${item.id}` : `${item.documentId}-${item.versionNumber}`;
//         if (!seen.has(key)) {
//           seen.add(key);
//           unique.push(item);
//         }
//       }
//       setReviews(unique);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to load pending reviews');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadReviews();
//   }, [role]);

//   const handleEscalate = async (id) => {
//     try {
//       await dispatch(escalateReview(id)).unwrap();
//       showNotification('Review cycle escalated to Project Director.', 'success');
//       loadReviews();
//     } catch (err) {
//       setError(err?.message || 'Failed to escalate review');
//     }
//   };

//   const handleViewPreview = async (versionId) => {
//     try {
//       const res = await axios.get(`/api/versions/${versionId}`);
//       setPreviewContent(res.data?.contentDelta || 'No content preview available.');
//     } catch (err) {
//       setPreviewContent('Could not fetch content preview.');
//     }
//   };

//   return (
//     <div className="review-list-container">
//       <div className="page-header">
//         <div>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
//             <div className="logo-badge" style={{ width: '44px', height: '44px', fontSize: '1.25rem', margin: 0 }}>
//               <Scale size={24} />
//             </div>
//             <div>
//               <h1 className="page-title" style={{ margin: 0, fontSize: '1.85rem' }}>Quality Reviews</h1>
//               <p className="page-subtitle" style={{ margin: '0.2rem 0 0' }}>
//                 {isDirector
//                   ? 'Platform-wide pending quality audit cycles'
//                   : `Pending audits assigned to @${username}`}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <ErrorHandler message={error} onDismiss={() => setError(null)} />

//       {loading && (
//         <div className="loading-state">
//           <div className="spinner" />
//           <span>Loading reviews...</span>
//         </div>
//       )}

//       {!loading && reviews.length === 0 && (
//         <EmptyState
//           title="No pending reviews"
//           description="All document version submissions have been processed."
//         />
//       )}

//       {!loading && reviews.length > 0 && (
//         <div className="content-card" style={{ padding: 0, overflow: 'hidden' }}>
//           <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
//             <thead>
//               <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-subtle)' }}>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Cycle ID</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Document</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Version</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Assigned Reviewer</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Opened</th>
//                 <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {reviews.map((r) => (
//                 <tr key={r.id} style={{ borderBottom: '1px solid var(--border-subtle)', transition: 'background 0.2s' }}>
//                   <td style={{ padding: '1rem 1.25rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>#{r.id}</td>
//                   <td style={{ padding: '1rem 1.25rem' }}>
//                     <strong>{r.documentTitle || `#${r.documentId}`}</strong>
//                   </td>
//                   <td style={{ padding: '1rem 1.25rem' }}>
//                     <span className="version-number-pill">v{r.versionNumber}</span>
//                   </td>
//                   <td style={{ padding: '1rem 1.25rem', color: 'var(--text-secondary)' }}>@{r.reviewerUsername || 'Unassigned'}</td>
//                   <td style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
//                     {r.openedAt ? new Date(r.openedAt).toLocaleDateString() : 'Recent'}
//                   </td>
//                   <td style={{ padding: '1rem 1.25rem' }}>
//                     <div className="action-buttons-group" style={{ display: 'flex', gap: '0.5rem' }}>
//                       <button
//                         type="button"
//                         className="btn-secondary btn-sm"
//                         onClick={() => handleViewPreview(r.versionId)}
//                       >
//                         <Eye size={14} /> Preview
//                       </button>

//                       <button
//                         id={`decide-review-${r.id}`}
//                         type="button"
//                         className="btn-accent btn-sm"
//                         onClick={() => setSelectedReview(r)}
//                       >
//                         <Scale size={14} /> Decide
//                       </button>

//                       {role === 'QUALITY_REVIEWER' && (
//                         <button
//                           type="button"
//                           className="btn-warning btn-sm"
//                           onClick={() => handleEscalate(r.id)}
//                         >
//                           <ArrowUpRight size={14} /> Escalate
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Content Delta Preview Modal */}
//       {previewContent !== null && (
//         <div className="modal-overlay" role="dialog" aria-modal="true">
//           <div className="modal-content" style={{ maxWidth: '650px' }}>
//             <div className="modal-header">
//               <h2 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//                 <Eye size={20} color="#0ea5e9" /> Version Content Delta
//               </h2>
//               <button
//                 type="button"
//                 className="modal-close-btn"
//                 aria-label="Close"
//                 onClick={() => setPreviewContent(null)}
//               >
//                 ×
//               </button>
//             </div>
//             <div className="preview-content-box" style={{ maxHeight: '350px', overflowY: 'auto', background: 'rgba(15,23,42,0.85)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', margin: '1rem 0' }}>
//               <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
//                 {previewContent}
//               </pre>
//             </div>
//             <div className="modal-footer">
//               <button
//                 type="button"
//                 className="btn-secondary"
//                 onClick={() => setPreviewContent(null)}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Decision Modal */}
//       {selectedReview && (
//         <ReviewForm
//           reviewCycle={selectedReview}
//           onClose={() => setSelectedReview(null)}
//           onDecided={loadReviews}
//         />
//       )}
//     </div>
//   );
// };

// export default ReviewList;

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { CheckCircle2, XCircle, AlertTriangle, Eye, ArrowUpRight, ShieldAlert, Sparkles, Scale } from 'lucide-react';
import { escalateReview } from '../../store/slices/reviewSlice';
import ReviewForm from './ReviewForm';
import EmptyState from '../common/EmptyState';
import ErrorHandler from '../ErrorHandler';
import { showNotification } from '../NotificationStack';

const ReviewList = () => {
  const dispatch = useDispatch();
  const { role, username } = useSelector((state) => state.auth || {});

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);
  const [previewContent, setPreviewContent] = useState(null);

  const isDirector = role === 'PROJECT_DIRECTOR';

  const loadReviews = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = isDirector ? '/api/reviews/all-pending' : '/api/reviews/pending';
      const res = await axios.get(url);
      const raw = Array.isArray(res.data) ? res.data : [];
      const seen = new Set();
      const unique = [];
      for (const item of raw) {
        const key = item.id ? `id-${item.id}` : `${item.documentId}-${item.versionNumber}`;
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(item);
        }
      }
      setReviews(unique);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load pending reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, [role]);

  const handleEscalate = async (id) => {
    try {
      await dispatch(escalateReview(id)).unwrap();
      showNotification('Review cycle escalated to Project Director.', 'success');
      loadReviews();
    } catch (err) {
      setError(err?.message || 'Failed to escalate review');
    }
  };

  const handleViewPreview = async (versionId) => {
    try {
      const res = await axios.get(`/api/versions/${versionId}`);
      setPreviewContent(res.data?.contentDelta || 'No content preview available.');
    } catch (err) {
      setPreviewContent('Could not fetch content preview.');
    }
  };

  return (
    <div className="review-list-container">
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div className="logo-badge" style={{ width: '44px', height: '44px', fontSize: '1.25rem', margin: 0 }}>
              <Scale size={24} />
            </div>
            <div>
              <h1 className="page-title" style={{ margin: 0, fontSize: '1.85rem' }}>Quality Reviews</h1>
              <p className="page-subtitle" style={{ margin: '0.2rem 0 0' }}>
                {isDirector
                  ? 'Platform-wide pending quality audit cycles'
                  : `Pending audits assigned to @${username}`}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading reviews...</span>
        </div>
      )}

      {!loading && reviews.length === 0 && (
        <EmptyState
          title="No pending reviews"
          description="All document version submissions have been processed."
        />
      )}

      {!loading && reviews.length > 0 && (
        <div className="content-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Cycle ID</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Document</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Version</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Assigned Reviewer</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Opened</th>
                <th style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r.id} style={{ borderBottom: '1px solid var(--border-subtle)', transition: 'background 0.2s' }}>
                  <td style={{ padding: '1rem 1.25rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>#{r.id}</td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <strong>{r.documentTitle || `#${r.documentId}`}</strong>
                  </td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <span className="version-number-pill">v{r.versionNumber}</span>
                  </td>
                  <td style={{ padding: '1rem 1.25rem', color: 'var(--text-secondary)' }}>@{r.reviewerUsername || 'Unassigned'}</td>
                  <td style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {r.openedAt ? new Date(r.openedAt).toLocaleDateString() : 'Recent'}
                  </td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <div className="action-buttons-group" style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        onClick={() => handleViewPreview(r.versionId)}
                      >
                        <Eye size={14} /> Preview
                      </button>

                      <button
                        id={`decide-review-${r.id}`}
                        type="button"
                        className="btn-accent btn-sm"
                        onClick={() => setSelectedReview(r)}
                      >
                        <Scale size={14} /> Decide
                      </button>

                      {role === 'QUALITY_REVIEWER' && (
                        <button
                          type="button"
                          className="btn-warning btn-sm"
                          onClick={() => handleEscalate(r.id)}
                        >
                          <ArrowUpRight size={14} /> Escalate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Content Delta Preview Modal */}
      {previewContent !== null && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-content" style={{ maxWidth: '650px' }}>
            <div className="modal-header">
              <h2 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Eye size={20} color="#0ea5e9" /> Version Content Delta
              </h2>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close"
                onClick={() => setPreviewContent(null)}
              >
                ×
              </button>
            </div>
            <div className="preview-content-box" style={{ maxHeight: '350px', overflowY: 'auto', background: 'rgba(15,23,42,0.85)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', margin: '1rem 0' }}>
              <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                {previewContent}
              </pre>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setPreviewContent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Decision Modal */}
      {selectedReview && (
        <ReviewForm
          reviewCycle={selectedReview}
          onClose={() => setSelectedReview(null)}
          onDecided={loadReviews}
        />
      )}
    </div>
  );
};

export default ReviewList;