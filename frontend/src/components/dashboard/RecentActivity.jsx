// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchRecentActivity } from '../../store/slices/auditSlice';

// const ACTION_MAP = {
//   WORKSPACE_CREATED: 'Workspace created',
//   WORKSPACE_ARCHIVED: 'Workspace archived',
//   MEMBER_ADDED: 'Member added',
//   DOCUMENT_CREATED: 'Document created',
//   DOCUMENT_ARCHIVED: 'Document archived',
//   VERSION_SAVED: 'Version saved',
//   VERSION_SUBMITTED: 'Version submitted',
//   VERSION_RETRACTED: 'Version retracted',
//   REVIEW_OPENED: 'Review opened',
//   REVIEW_DECIDED: 'Review decided',
//   REVIEW_ESCALATED: 'Review escalated'
// };

// const formatRelativeTime = (timestamp) => {
//   if (!timestamp) return 'recently';
//   const diff = Date.now() - new Date(timestamp).getTime();
//   const minutes = Math.floor(diff / 60000);
//   if (minutes < 1) return 'just now';
//   if (minutes < 60) return `${minutes}m ago`;
//   const hours = Math.floor(minutes / 60);
//   if (hours < 24) return `${hours}h ago`;
//   const days = Math.floor(hours / 24);
//   return `${days}d ago`;
// };

// const RecentActivity = () => {
//   const dispatch = useDispatch();
//   const { recentActivity, loading } = useSelector((state) => state.audit || {});

//   useEffect(() => {
//     dispatch(fetchRecentActivity());
//   }, [dispatch]);

//   return (
//     <div className="recent-activity-card">
//       <div className="card-header-clean">
//         <h3>Recent Platform Activity</h3>
//       </div>

//       {loading && (
//         <div className="loading-state-sm">
//           <span>Loading activity...</span>
//         </div>
//       )}

//       {!loading && (!recentActivity || recentActivity.length === 0) && (
//         <p className="empty-text-muted">No recent activity logged.</p>
//       )}

//       {!loading && recentActivity && recentActivity.length > 0 && (
//         <ul className="activity-timeline">
//           {recentActivity.slice(0, 10).map((act, index) => (
//             <li key={act.id || index} className="activity-item">
//               <div className="activity-indicator" />
//               <div className="activity-details">
//                 <p className="activity-label">
//                   <strong>@{act.actorUsername || 'System'}</strong>{' '}
//                   {ACTION_MAP[act.actionType] || act.actionType || 'performed an action'}
//                 </p>
//                 <p className="activity-description">{act.description}</p>
//               </div>
//               <span className="activity-time">
//                 {formatRelativeTime(act.performedAt || act.timestamp)}
//               </span>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default RecentActivity;

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecentActivity } from '../../store/slices/auditSlice';

const ACTION_MAP = {
  WORKSPACE_CREATED: 'Workspace created',
  WORKSPACE_ARCHIVED: 'Workspace archived',
  MEMBER_ADDED: 'Member added',
  DOCUMENT_CREATED: 'Document created',
  DOCUMENT_ARCHIVED: 'Document archived',
  VERSION_SAVED: 'Version saved',
  VERSION_SUBMITTED: 'Version submitted',
  VERSION_RETRACTED: 'Version retracted',
  REVIEW_OPENED: 'Review opened',
  REVIEW_DECIDED: 'Review decided',
  REVIEW_ESCALATED: 'Review escalated'
};

const formatRelativeTime = (timestamp) => {
  if (!timestamp) return 'recently';
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

const RecentActivity = () => {
  const dispatch = useDispatch();
  const { recentActivity, loading } = useSelector((state) => state.audit || {});

  useEffect(() => {
    dispatch(fetchRecentActivity());
  }, [dispatch]);

  return (
    <div className="recent-activity-card">
      <div className="card-header-clean">
        <h3>Recent Platform Activity</h3>
      </div>

      {loading && (
        <div className="loading-state-sm">
          <span>Loading activity...</span>
        </div>
      )}

      {!loading && (!recentActivity || recentActivity.length === 0) && (
        <p className="empty-text-muted">No recent activity logged.</p>
      )}

      {!loading && recentActivity && recentActivity.length > 0 && (
        <ul className="activity-timeline">
          {recentActivity.slice(0, 10).map((act, index) => (
            <li key={act.id || index} className="activity-item">
              <div className="activity-indicator" />
              <div className="activity-details">
                <p className="activity-label">
                  <strong>@{act.actorUsername || 'System'}</strong>{' '}
                  {ACTION_MAP[act.actionType] || act.actionType || 'performed an action'}
                </p>
                <p className="activity-description">{act.description}</p>
              </div>
              <span className="activity-time">
                {formatRelativeTime(act.performedAt || act.timestamp)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentActivity;