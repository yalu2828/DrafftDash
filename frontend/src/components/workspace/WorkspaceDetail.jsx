import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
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
            ← Back to Workspaces
          </button>
          <h1 className="page-title">{workspace?.name || `Workspace #${id}`}</h1>
          <p className="page-subtitle">{workspace?.description}</p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate(`/documents?workspaceId=${id}`)}
        >
          View Workspace Documents
        </button>
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      {/* Summary Metrics */}
      <div className="stats-row">
        <div className="stat-card accent-indigo">
          <span className="stat-title">Total Members</span>
          <span className="stat-number">{summary?.memberCount ?? 1}</span>
        </div>
        <div className="stat-card accent-blue">
          <span className="stat-title">Total Documents</span>
          <span className="stat-number">{summary?.totalDocuments ?? 0}</span>
        </div>
        <div className="stat-card accent-amber">
          <span className="stat-title">Drafts</span>
          <span className="stat-number">{summary?.draftCount ?? 0}</span>
        </div>
        <div className="stat-card accent-purple">
          <span className="stat-title">In Review</span>
          <span className="stat-number">{summary?.inReviewCount ?? 0}</span>
        </div>
        <div className="stat-card accent-emerald">
          <span className="stat-title">Approved</span>
          <span className="stat-number">{summary?.approvedCount ?? 0}</span>
        </div>
      </div>

      <div className="ws-capacity-section">
        <h3>Member Capacity</h3>
        <CapacityBar
          current={summary?.memberCount ?? 1}
          limit={workspace?.capacityLimit || 10}
        />
      </div>

      {/* Member Invitation (Project Director only) */}
      {isDirector && (
        <div className="invite-member-card">
          <h3>Invite New Member</h3>
          <form onSubmit={handleInvite} className="invite-form-grid">
            <div className="form-group">
              <label htmlFor="invite-user">User</label>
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
              <label htmlFor="invite-role">Role</label>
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

            <div className="form-action-align">
              <button
                id="invite-submit"
                type="submit"
                className="btn-accent"
                disabled={inviting}
              >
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
