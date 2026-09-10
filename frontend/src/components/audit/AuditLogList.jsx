// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import axios from 'axios';
// import EmptyState from '../common/EmptyState';
// import ErrorHandler from '../ErrorHandler';

// const EMOJI_ACTION_MAP = {
//   WORKSPACE_CREATED: '🏢 Workspace Created',
//   WORKSPACE_ARCHIVED: '📦 Workspace Archived',
//   MEMBER_ADDED: '👥 Member Enrolled',
//   DOCUMENT_CREATED: '📄 Document Created',
//   DOCUMENT_ARCHIVED: '🗄️ Document Archived',
//   VERSION_SAVED: '💾 Version Draft Saved',
//   VERSION_SUBMITTED: '📨 Version Submitted',
//   VERSION_RETRACTED: '↩️ Version Retracted',
//   REVIEW_OPENED: '🔍 Review Opened',
//   REVIEW_DECIDED: '⚖️ Review Decided',
//   REVIEW_ESCALATED: '⚡ Review Escalated'
// };

// const AuditLogList = () => {
//   const location = useLocation();
//   const query = new URLSearchParams(location.search);
//   const docId = query.get('docId');

//   const [logs, setLogs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const loadLogs = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const url = docId ? `/api/audit/document/${docId}` : '/api/audit/recent';
//       const res = await axios.get(url);
//       setLogs(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to load audit logs.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadLogs();
//   }, [docId]);

//   return (
//     <div className="audit-log-container">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Platform Audit Trail</h1>
//           <p className="page-subtitle">
//             {docId ? `Audit trail for Document #${docId}` : 'Immutable system events and governance records'}
//           </p>
//         </div>
//       </div>

//       <ErrorHandler message={error} onDismiss={() => setError(null)} />

//       {loading && (
//         <div className="loading-state">
//           <div className="spinner" />
//           <span>Loading audit records...</span>
//         </div>
//       )}

//       {!loading && logs.length === 0 && (
//         <EmptyState
//           title="No audit logs found"
//           description="No action events have been recorded for this scope yet."
//         />
//       )}

//       {!loading && logs.length > 0 && (
//         <div className="audit-table-container">
//           <table className="data-table">
//             <thead>
//               <tr>
//                 <th>Action</th>
//                 <th>Actor</th>
//                 <th>Target Entity</th>
//                 <th>Target ID</th>
//                 <th>Description</th>
//                 <th>Timestamp</th>
//               </tr>
//             </thead>
//             <tbody>
//               {logs.map((log) => (
//                 <tr key={log.id}>
//                   <td>
//                     <span className="action-emoji-badge">
//                       {EMOJI_ACTION_MAP[log.actionType] || `⚙️ ${log.actionType}`}
//                     </span>
//                   </td>
//                   <td>
//                     <strong>@{log.actorUsername || 'system'}</strong>
//                   </td>
//                   <td>{log.targetEntity || '-'}</td>
//                   <td>#{log.targetId || '-'}</td>
//                   <td>{log.description}</td>
//                   <td>
//                     {log.performedAt
//                       ? new Date(log.performedAt).toLocaleString()
//                       : 'Recently'}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AuditLogList;

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import EmptyState from '../common/EmptyState';
import ErrorHandler from '../ErrorHandler';

const EMOJI_ACTION_MAP = {
  WORKSPACE_CREATED: '🏢 Workspace Created',
  WORKSPACE_ARCHIVED: '📦 Workspace Archived',
  MEMBER_ADDED: '👥 Member Enrolled',
  DOCUMENT_CREATED: '📄 Document Created',
  DOCUMENT_ARCHIVED: '🗄️ Document Archived',
  VERSION_SAVED: '💾 Version Draft Saved',
  VERSION_SUBMITTED: '📨 Version Submitted',
  VERSION_RETRACTED: '↩️ Version Retracted',
  REVIEW_OPENED: '🔍 Review Opened',
  REVIEW_DECIDED: '⚖️ Review Decided',
  REVIEW_ESCALATED: '⚡ Review Escalated'
};

const AuditLogList = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const docId = query.get('docId');

  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadLogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = docId ? `/api/audit/document/${docId}` : '/api/audit/recent';
      const res = await axios.get(url);
      setLogs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load audit logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, [docId]);

  return (
    <div className="audit-log-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Platform Audit Trail</h1>
          <p className="page-subtitle">
            {docId ? `Audit trail for Document #${docId}` : 'Immutable system events and governance records'}
          </p>
        </div>
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading audit records...</span>
        </div>
      )}

      {!loading && logs.length === 0 && (
        <EmptyState
          title="No audit logs found"
          description="No action events have been recorded for this scope yet."
        />
      )}

      {!loading && logs.length > 0 && (
        <div className="audit-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Action</th>
                <th>Actor</th>
                <th>Target Entity</th>
                <th>Target ID</th>
                <th>Description</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td>
                    <span className="action-emoji-badge">
                      {EMOJI_ACTION_MAP[log.actionType] || `⚙️ ${log.actionType}`}
                    </span>
                  </td>
                  <td>
                    <strong>@{log.actorUsername || 'system'}</strong>
                  </td>
                  <td>{log.targetEntity || '-'}</td>
                  <td>#{log.targetId || '-'}</td>
                  <td>{log.description}</td>
                  <td>
                    {log.performedAt
                      ? new Date(log.performedAt).toLocaleString()
                      : 'Recently'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AuditLogList;