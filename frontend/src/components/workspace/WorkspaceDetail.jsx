// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import axios from 'axios';
// import { ArrowLeft, Building2, Users, FileText, UserPlus, Layers, Shield, Sparkles } from 'lucide-react';
// import { fetchWorkspaceSummary } from '../../store/slices/workspaceSlice';
// import { fetchAllUsers } from '../../store/slices/authSlice';
// import CapacityBar from '../common/CapacityBar';
// import ErrorHandler from '../ErrorHandler';
// import { showNotification } from '../NotificationStack';

// const WorkspaceDetail = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { role, allUsers } = useSelector((state) => state.auth || {});
//   const { summary } = useSelector((state) => state.workspaces || {});

//   const [workspace, setWorkspace] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Invite Member states
//   const [inviteUserId, setInviteUserId] = useState('');
//   const [inviteRole, setInviteRole] = useState('CREATOR');
//   const [inviting, setInviting] = useState(false);

//   const isDirector = role === 'PROJECT_DIRECTOR';

//   useEffect(() => {
//     const loadData = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const wsRes = await axios.get(`/api/workspaces/${id}`);
//         setWorkspace(wsRes.data);
//         dispatch(fetchWorkspaceSummary(id));
//         if (isDirector) {
//           dispatch(fetchAllUsers());
//         }
//       } catch (err) {
//         setError(err.response?.data?.message || 'Failed to load workspace');
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (id) loadData();
//   }, [id, isDirector, dispatch]);

//   const handleInvite = async (e) => {
//     e.preventDefault();
//     if (!inviteUserId) {
//       setError('Please select a user to invite.');
//       return;
//     }

//     setInviting(true);
//     setError(null);
//     try {
//       await axios.post(`/api/workspaces/${id}/members`, {
//         userId: Number(inviteUserId),
//         memberRole: inviteRole
//       });
//       showNotification('Member invited successfully.', 'success');
//       dispatch(fetchWorkspaceSummary(id));
//       setInviteUserId('');
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to invite member');
//     } finally {
//       setInviting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="loading-state">
//         <div className="spinner" />
//         <span>Loading workspace details...</span>
//       </div>
//     );
//   }

//   return (
//     <div className="workspace-detail-container">
//       <div className="page-header">
//         <div>
//           <button
//             type="button"
//             className="btn-link"
//             onClick={() => navigate('/workspaces')}
//           >
//             <ArrowLeft size={16} /> Back to Workspaces
//           </button>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.5rem' }}>
//             <div className="logo-badge" style={{ width: '44px', height: '44px', fontSize: '1.25rem', margin: 0 }}>
//               <Building2 size={24} />
//             </div>
//             <div>
//               <h1 className="page-title" style={{ margin: 0, fontSize: '1.85rem' }}>
//                 {workspace?.name || `Workspace #${id}`}
//               </h1>
//               <p className="page-subtitle" style={{ margin: '0.2rem 0 0' }}>
//                 {workspace?.description || 'Collaborative workspace environment'}
//               </p>
//             </div>
//           </div>
//         </div>

//         <button
//           type="button"
//           className="btn-primary"
//           onClick={() => navigate(`/documents?workspaceId=${id}`)}
//         >
//           <FileText size={18} /> View Workspace Documents
//         </button>
//       </div>

//       <ErrorHandler message={error} onDismiss={() => setError(null)} />

//       {/* Summary Metrics */}
//       <div className="stat-cards-grid" style={{ marginBottom: '2rem' }}>
//         <div className="stat-card-widget accent-card-indigo">
//           <span className="stat-card-title">Total Members</span>
//           <span className="stat-card-number">{summary?.memberCount ?? 1}</span>
//         </div>
//         <div className="stat-card-widget accent-card-blue">
//           <span className="stat-card-title">Total Documents</span>
//           <span className="stat-card-number">{summary?.totalDocuments ?? 0}</span>
//         </div>
//         <div className="stat-card-widget accent-card-amber">
//           <span className="stat-card-title">Drafts</span>
//           <span className="stat-card-number">{summary?.draftCount ?? 0}</span>
//         </div>
//         <div className="stat-card-widget accent-card-purple">
//           <span className="stat-card-title">In Review</span>
//           <span className="stat-card-number">{summary?.inReviewCount ?? 0}</span>
//         </div>
//         <div className="stat-card-widget accent-card-emerald">
//           <span className="stat-card-title">Approved</span>
//           <span className="stat-card-number">{summary?.approvedCount ?? 0}</span>
//         </div>
//       </div>

//       <div className="content-card" style={{ marginBottom: '2rem' }}>
//         <div className="card-header-clean">
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
//             <Users size={20} color="#818cf8" />
//             <h3 style={{ margin: 0 }}>Member Capacity</h3>
//           </div>
//         </div>
//         <CapacityBar
//           current={summary?.memberCount ?? 1}
//           limit={workspace?.capacityLimit || 10}
//         />
//       </div>

//       {/* Member Invitation (Project Director only) */}
//       {isDirector && (
//         <div className="content-card">
//           <div className="card-header-clean">
//             <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
//               <UserPlus size={20} color="#0ea5e9" />
//               <h3 style={{ margin: 0 }}>Invite Team Member</h3>
//             </div>
//             <span className="role-tag">Director Privilege</span>
//           </div>

//           <form onSubmit={handleInvite} className="invite-form-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr auto', gap: '1rem', alignItems: 'flex-end' }}>
//             <div className="form-group">
//               <label htmlFor="invite-user">Select Platform User</label>
//               <select
//                 id="invite-user"
//                 className="form-select"
//                 value={inviteUserId}
//                 onChange={(e) => setInviteUserId(e.target.value)}
//                 required
//               >
//                 <option value="">Select a user...</option>
//                 {(allUsers || []).map((u) => (
//                   <option key={u.id} value={u.id}>
//                     {u.username} ({u.email || u.role})
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="form-group">
//               <label htmlFor="invite-role">Assigned Workspace Role</label>
//               <select
//                 id="invite-role"
//                 className="form-select"
//                 value={inviteRole}
//                 onChange={(e) => setInviteRole(e.target.value)}
//               >
//                 <option value="CREATOR">CREATOR</option>
//                 <option value="REVIEWER">REVIEWER</option>
//                 <option value="OBSERVER">OBSERVER</option>
//               </select>
//             </div>

//             <div>
//               <button
//                 id="invite-submit"
//                 type="submit"
//                 className="btn-accent"
//                 disabled={inviting}
//                 style={{ height: '42px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
//               >
//                 <UserPlus size={16} />
//                 {inviting ? 'Inviting...' : 'Invite Member'}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// };

// export default WorkspaceDetail;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { ArrowLeft, Building2, Users, FileText, UserPlus, Layers, Shield, Sparkles } from 'lucide-react';
import { fetchWorkspaceSummary } from '../../store/slices/workspaceSlice';
import { fetchAllUsers } from '../../store/slices/authSlice';
import CapacityBar from '../common/CapacityBar';
import ErrorHandler from '../ErrorHandler';
import { showNotification } from '../NotificationStack';

const WorkspaceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { role, allUsers } = useSelector((state) => state.auth || {});
  const { summary } = useSelector((state) => state.workspaces || {});

  const [workspace, setWorkspace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Invite Member states
  const [inviteUserId, setInviteUserId] = useState('');
  const [inviteRole, setInviteRole] = useState('CREATOR');
  const [inviting, setInviting] = useState(false);

  const isDirector = role === 'PROJECT_DIRECTOR';

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const wsRes = await axios.get(`/api/workspaces/${id}`);
        setWorkspace(wsRes.data);
        dispatch(fetchWorkspaceSummary(id));
        if (isDirector) {
          dispatch(fetchAllUsers());
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load workspace');
      } finally {
        setLoading(false);
      }
    };
    if (id) loadData();
  }, [id, isDirector, dispatch]);

  const handleInvite = async (e) => {
    e.preventDefault();
    if (!inviteUserId) {
      setError('Please select a user to invite.');
      return;
    }

    setInviting(true);
    setError(null);
    try {
      await axios.post(`/api/workspaces/${id}/members`, {
        userId: Number(inviteUserId),
        memberRole: inviteRole
      });
      showNotification('Member invited successfully.', 'success');
      dispatch(fetchWorkspaceSummary(id));
      setInviteUserId('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to invite member');
    } finally {
      setInviting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" />
        <span>Loading workspace details...</span>
      </div>
    );
  }

  return (
    <div className="workspace-detail-container">
      <div className="page-header">
        <div>
          <button
            type="button"
            className="btn-link"
            onClick={() => navigate('/workspaces')}
          >
            <ArrowLeft size={16} /> Back to Workspaces
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.5rem' }}>
            <div className="logo-badge" style={{ width: '44px', height: '44px', fontSize: '1.25rem', margin: 0 }}>
              <Building2 size={24} />
            </div>
            <div>
              <h1 className="page-title" style={{ margin: 0, fontSize: '1.85rem' }}>
                {workspace?.name || `Workspace #${id}`}
              </h1>
              <p className="page-subtitle" style={{ margin: '0.2rem 0 0' }}>
                {workspace?.description || 'Collaborative workspace environment'}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate(`/documents?workspaceId=${id}`)}
        >
          <FileText size={18} /> View Workspace Documents
        </button>
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      {/* Summary Metrics */}
      <div className="stat-cards-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card-widget accent-card-indigo">
          <span className="stat-card-title">Total Members</span>
          <span className="stat-card-number">{summary?.memberCount ?? 1}</span>
        </div>
        <div className="stat-card-widget accent-card-blue">
          <span className="stat-card-title">Total Documents</span>
          <span className="stat-card-number">{summary?.totalDocuments ?? 0}</span>
        </div>
        <div className="stat-card-widget accent-card-amber">
          <span className="stat-card-title">Drafts</span>
          <span className="stat-card-number">{summary?.draftCount ?? 0}</span>
        </div>
        <div className="stat-card-widget accent-card-purple">
          <span className="stat-card-title">In Review</span>
          <span className="stat-card-number">{summary?.inReviewCount ?? 0}</span>
        </div>
        <div className="stat-card-widget accent-card-emerald">
          <span className="stat-card-title">Approved</span>
          <span className="stat-card-number">{summary?.approvedCount ?? 0}</span>
        </div>
      </div>

      <div className="content-card" style={{ marginBottom: '2rem' }}>
        <div className="card-header-clean">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Users size={20} color="#818cf8" />
            <h3 style={{ margin: 0 }}>Member Capacity</h3>
          </div>
        </div>
        <CapacityBar
          current={summary?.memberCount ?? 1}
          limit={workspace?.capacityLimit || 10}
        />
      </div>

      {/* Member Invitation (Project Director only) */}
      {isDirector && (
        <div className="content-card">
          <div className="card-header-clean">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <UserPlus size={20} color="#0ea5e9" />
              <h3 style={{ margin: 0 }}>Invite Team Member</h3>
            </div>
            <span className="role-tag">Director Privilege</span>
          </div>

          <form onSubmit={handleInvite} className="invite-form-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr auto', gap: '1rem', alignItems: 'flex-end' }}>
            <div className="form-group">
              <label htmlFor="invite-user">Select Platform User</label>
              <select
                id="invite-user"
                className="form-select"
                value={inviteUserId}
                onChange={(e) => setInviteUserId(e.target.value)}
                required
              >
                <option value="">Select a user...</option>
                {(allUsers || []).map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.username} ({u.email || u.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="invite-role">Assigned Workspace Role</label>
              <select
                id="invite-role"
                className="form-select"
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
              >
                <option value="CREATOR">CREATOR</option>
                <option value="REVIEWER">REVIEWER</option>
                <option value="OBSERVER">OBSERVER</option>
              </select>
            </div>

            <div>
              <button
                id="invite-submit"
                type="submit"
                className="btn-accent"
                disabled={inviting}
                style={{ height: '42px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <UserPlus size={16} />
                {inviting ? 'Inviting...' : 'Invite Member'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default WorkspaceDetail;