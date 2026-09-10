import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchWorkspaces } from '../../store/slices/workspaceSlice';
import { fetchDocuments } from '../../store/slices/documentSlice';
import { fetchPendingReviews, fetchAllPendingReviews } from '../../store/slices/reviewSlice';
import StatCards from './StatCards';
import StatusDistributionBar from './StatusDistributionBar';
import RecentActivity from './RecentActivity';

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { username, role } = useSelector((state) => state.auth);
  const workspaces = useSelector((state) => state.workspaces.items);
  const documents = useSelector((state) => state.documents.items);
  const reviews = useSelector((state) => state.reviews.items);

  useEffect(() => {
    dispatch(fetchWorkspaces());
    dispatch(fetchDocuments());
    if (role === 'PROJECT_DIRECTOR') {
      dispatch(fetchAllPendingReviews());
    } else if (role === 'QUALITY_REVIEWER') {
      dispatch(fetchPendingReviews());
    }
  }, [dispatch, role]);

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 800, color: '#0f172a' }}>
          Welcome, {username || 'Operator'}
        </h1>
        <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>
          Real-time collaborative documentation control and quality telemetry.
        </p>
      </div>

      <StatCards workspaces={workspaces} documents={documents} reviews={reviews} />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginTop: '24px' }}>
        <div>
          <StatusDistributionBar documents={documents} />

          <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>Active Workspaces</h3>
              <button
                onClick={() => navigate('/workspaces')}
                style={{ background: 'none', border: 'none', color: '#4f46e5', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}
              >
                View all →
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '14px' }}>
              {workspaces.slice(0, 4).map((ws) => (
                <div
                  key={ws.id}
                  onClick={() => navigate(`/documents?workspaceId=${ws.id}`)}
                  style={{
                    padding: '14px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    cursor: 'pointer',
                    background: '#f8fafc',
                  }}
                >
                  <strong style={{ fontSize: '14px', color: '#0f172a', display: 'block' }}>{ws.name}</strong>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Max {ws.capacityLimit} members</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}