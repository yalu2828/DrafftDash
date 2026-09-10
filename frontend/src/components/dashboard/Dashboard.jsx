// import React, { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { fetchWorkspaces } from '../../store/slices/workspaceSlice';
// import { fetchDocuments } from '../../store/slices/documentSlice';
// import { fetchPendingReviews, fetchAllPendingReviews } from '../../store/slices/reviewSlice';
// import StatCards from './StatCards';
// import StatusDistributionBar from './StatusDistributionBar';
// import RecentActivity from './RecentActivity';
// import ReviewForm from '../review/ReviewForm';
// import DocumentForm from '../document/DocumentForm';
// import WorkspaceForm from '../workspace/WorkspaceForm';
// import EmptyState from '../common/EmptyState';

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { username, role } = useSelector((state) => state.auth || {});
//   const workspaces = useSelector((state) => state.workspaces?.items || []);
//   const documents = useSelector((state) => state.documents?.items || []);
//   const reviews = useSelector((state) => state.reviews?.items || []);

//   const [isDocFormOpen, setIsDocFormOpen] = useState(false);
//   const [isWsFormOpen, setIsWsFormOpen] = useState(false);
//   const [previewContent, setPreviewContent] = useState(null);
//   const [selectedReview, setSelectedReview] = useState(null);

//   const isDirector = role === 'PROJECT_DIRECTOR';
//   const isReviewer = role === 'QUALITY_REVIEWER';
//   const isCreator = role === 'CONTENT_CREATOR';

//   useEffect(() => {
//     dispatch(fetchWorkspaces());
//     dispatch(fetchDocuments());
//     if (isDirector) {
//       dispatch(fetchAllPendingReviews());
//     } else if (isReviewer) {
//       dispatch(fetchPendingReviews());
//     }
//   }, [dispatch, isDirector, isReviewer]);

//   const handlePreviewVersion = async (versionId) => {
//     try {
//       const res = await axios.get(`/api/versions/${versionId}`);
//       setPreviewContent(res.data?.contentDelta || 'No content available');
//     } catch {
//       setPreviewContent('Failed to fetch version content.');
//     }
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="dashboard-welcome-banner">
//         <div>
//           <h1 className="welcome-heading">Welcome back, {username || 'Team Member'}! 👋</h1>
//           <p className="welcome-sub">
//             Collaborative versioning platform for technical documentation and quality assurance.
//           </p>
//         </div>

//         <div className="quick-actions-row">
//           {isDirector && (
//             <button
//               type="button"
//               className="btn-primary"
//               onClick={() => setIsWsFormOpen(true)}
//             >
//               + New Workspace
//             </button>
//           )}
//           {isCreator && (
//             <button
//               type="button"
//               className="btn-primary"
//               onClick={() => setIsDocFormOpen(true)}
//             >
//               + New Document
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Metrics Row */}
//       <StatCards />

//       <div className="dashboard-main-grid">
//         {/* Left Column: Quick Workspaces & Status Distribution */}
//         <div className="grid-left-col">
//           <div className="content-card">
//             <div className="card-header-clean">
//               <h3>Quick Workspaces</h3>
//               <button
//                 type="button"
//                 className="btn-link"
//                 onClick={() => navigate('/workspaces')}
//               >
//                 View all →
//               </button>
//             </div>

//             {workspaces.length === 0 ? (
//               <EmptyState
//                 title="No workspaces yet"
//                 description="Create a workspace to organize your documentation."
//               />
//             ) : (
//               <div className="quick-workspace-grid">
//                 {workspaces.slice(0, 4).map((ws) => (
//                   <div
//                     key={ws.id}
//                     className="quick-ws-card"
//                     onClick={() => navigate(`/workspaces/${ws.id}`)}
//                   >
//                     <span className={`status-badge status-${ws.status?.toLowerCase() || 'active'}`}>
//                       {ws.status || 'ACTIVE'}
//                     </span>
//                     <h4>{ws.name}</h4>
//                     <p className="quick-ws-desc">
//                       {ws.description?.slice(0, 60) || 'Collaborative documentation space'}...
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           <StatusDistributionBar documents={documents} />
//         </div>

//         {/* Right Column: Quality Queue & Recent Activity */}
//         <div className="grid-right-col">
//           {(isDirector || isReviewer) && (
//             <div className="content-card quality-queue-card">
//               <div className="card-header-clean">
//                 <h3>Quality Review Queue</h3>
//                 <span className="badge-pill-count">{reviews.length}</span>
//               </div>

//               {reviews.length === 0 ? (
//                 <p className="empty-text-muted">No pending review cycles.</p>
//               ) : (
//                 <div className="quality-queue-list">
//                   {reviews.slice(0, 5).map((r) => (
//                     <div key={r.id} className="quality-queue-item">
//                       <div className="queue-item-info">
//                         <strong>{r.documentTitle || `#${r.documentId}`}</strong>
//                         <span className="version-tag">v{r.versionNumber}</span>
//                       </div>
//                       <div className="queue-item-actions">
//                         <button
//                           type="button"
//                           className="btn-secondary btn-xs"
//                           onClick={() => handlePreviewVersion(r.versionId)}
//                         >
//                           Preview
//                         </button>
//                         <button
//                           type="button"
//                           className="btn-accent btn-xs"
//                           onClick={() => setSelectedReview(r)}
//                         >
//                           Decide
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           )}

//           <RecentActivity />
//         </div>
//       </div>

//       {/* Version Content Delta Preview Modal */}
//       {previewContent !== null && (
//         <div className="modal-overlay" role="dialog" aria-modal="true">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2 className="modal-title">Content Delta Preview</h2>
//               <button
//                 type="button"
//                 className="modal-close-btn"
//                 aria-label="Close"
//                 onClick={() => setPreviewContent(null)}
//               >
//                 ×
//               </button>
//             </div>
//             <div className="preview-content-box">
//               <pre>{previewContent}</pre>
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

//       {/* Review Decision Modal */}
//       {selectedReview && (
//         <ReviewForm
//           reviewCycle={selectedReview}
//           onClose={() => setSelectedReview(null)}
//           onDecided={() => {
//             if (isDirector) dispatch(fetchAllPendingReviews());
//             else dispatch(fetchPendingReviews());
//           }}
//         />
//       )}

//       {/* Document Create Modal */}
//       {isDocFormOpen && (
//         <DocumentForm
//           onClose={() => {
//             setIsDocFormOpen(false);
//             dispatch(fetchDocuments());
//           }}
//         />
//       )}

//       {/* Workspace Create Modal */}
//       {isWsFormOpen && (
//         <WorkspaceForm
//           onClose={() => {
//             setIsWsFormOpen(false);
//             dispatch(fetchWorkspaces());
//           }}
//         />
//       )}
//     </div>
//   );
// };

// export default Dashboard;

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { fetchWorkspaces } from '../../store/slices/workspaceSlice';
import { fetchDocuments } from '../../store/slices/documentSlice';
import { fetchPendingReviews, fetchAllPendingReviews } from '../../store/slices/reviewSlice';
import StatCards from './StatCards';
import StatusDistributionBar from './StatusDistributionBar';
import RecentActivity from './RecentActivity';
import ReviewForm from '../review/ReviewForm';
import DocumentForm from '../documents/DocumentForm';
import WorkspaceForm from '../workspace/WorkspaceForm';
import EmptyState from '../common/EmptyState';

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { username, role } = useSelector((state) => state.auth || {});
  const workspaces = useSelector((state) => state.workspaces?.items || []);
  const documents = useSelector((state) => state.documents?.items || []);
  const reviews = useSelector((state) => state.reviews?.items || []);

  const [isDocFormOpen, setIsDocFormOpen] = useState(false);
  const [isWsFormOpen, setIsWsFormOpen] = useState(false);
  const [previewContent, setPreviewContent] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);

  const isDirector = role === 'PROJECT_DIRECTOR';
  const isReviewer = role === 'QUALITY_REVIEWER';
  const isCreator = role === 'CONTENT_CREATOR';

  useEffect(() => {
    dispatch(fetchWorkspaces());
    dispatch(fetchDocuments());
    if (isDirector) {
      dispatch(fetchAllPendingReviews());
    } else if (isReviewer) {
      dispatch(fetchPendingReviews());
    }
  }, [dispatch, isDirector, isReviewer]);

  const handlePreviewVersion = async (versionId) => {
    try {
      const res = await axios.get(`/api/versions/${versionId}`);
      setPreviewContent(res.data?.contentDelta || 'No content available');
    } catch {
      setPreviewContent('Failed to fetch version content.');
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-welcome-banner">
        <div>
          <h1 className="welcome-heading">Welcome back, {username || 'Team Member'}! 👋</h1>
          <p className="welcome-sub">
            Collaborative versioning platform for technical documentation and quality assurance.
          </p>
        </div>

        <div className="quick-actions-row">
          {isDirector && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsWsFormOpen(true)}
            >
              + New Workspace
            </button>
          )}
          {(isDirector || isCreator) && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => setIsDocFormOpen(true)}
            >
              + New Document
            </button>
          )}
        </div>
      </div>

      {/* Metrics Row */}
      <StatCards />

      <div className="dashboard-main-grid">
        {/* Left Column: Quick Workspaces & Status Distribution */}
        <div className="grid-left-col">
          <div className="content-card">
            <div className="card-header-clean">
              <h3>Quick Workspaces</h3>
              <button
                type="button"
                className="btn-link"
                onClick={() => navigate('/workspaces')}
              >
                View all →
              </button>
            </div>

            {workspaces.length === 0 ? (
              <EmptyState
                title="No workspaces yet"
                description="Create a workspace to organize your documentation."
              />
            ) : (
              <div className="quick-workspace-grid">
                {workspaces.slice(0, 4).map((ws) => (
                  <div
                    key={ws.id}
                    className="quick-ws-card"
                    onClick={() => navigate(`/workspaces/${ws.id}`)}
                  >
                    <span className={`status-badge status-${ws.status?.toLowerCase() || 'active'}`}>
                      {ws.status || 'ACTIVE'}
                    </span>
                    <h4>{ws.name}</h4>
                    <p className="quick-ws-desc">
                      {ws.description?.slice(0, 60) || 'Collaborative documentation space'}...
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <StatusDistributionBar documents={documents} />
        </div>

        {/* Right Column: Quality Queue & Recent Activity */}
        <div className="grid-right-col">
          {(isDirector || isReviewer) && (
            <div className="content-card quality-queue-card">
              <div className="card-header-clean">
                <h3>Quality Review Queue</h3>
                <span className="badge-pill-count">{reviews.length}</span>
              </div>

              {reviews.length === 0 ? (
                <p className="empty-text-muted">No pending review cycles.</p>
              ) : (
                <div className="quality-queue-list">
                  {reviews.slice(0, 5).map((r) => (
                    <div key={r.id} className="quality-queue-item">
                      <div className="queue-item-info">
                        <strong>{r.documentTitle || `#${r.documentId}`}</strong>
                        <span className="version-tag">v{r.versionNumber}</span>
                      </div>
                      <div className="queue-item-actions">
                        <button
                          type="button"
                          className="btn-secondary btn-xs"
                          onClick={() => handlePreviewVersion(r.versionId)}
                        >
                          Preview
                        </button>
                        <button
                          type="button"
                          className="btn-accent btn-xs"
                          onClick={() => setSelectedReview(r)}
                        >
                          Decide
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <RecentActivity />
        </div>
      </div>

      {/* Version Content Delta Preview Modal */}
      {previewContent !== null && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Content Delta Preview</h2>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close"
                onClick={() => setPreviewContent(null)}
              >
                ×
              </button>
            </div>
            <div className="preview-content-box">
              <pre>{previewContent}</pre>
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

      {/* Review Decision Modal */}
      {selectedReview && (
        <ReviewForm
          reviewCycle={selectedReview}
          onClose={() => setSelectedReview(null)}
          onDecided={() => {
            if (isDirector) dispatch(fetchAllPendingReviews());
            else dispatch(fetchPendingReviews());
          }}
        />
      )}

      {/* Document Create Modal */}
      {isDocFormOpen && (
        <DocumentForm
          onClose={() => {
            setIsDocFormOpen(false);
            dispatch(fetchDocuments());
          }}
        />
      )}

      {/* Workspace Create Modal */}
      {isWsFormOpen && (
        <WorkspaceForm
          onClose={() => {
            setIsWsFormOpen(false);
            dispatch(fetchWorkspaces());
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;