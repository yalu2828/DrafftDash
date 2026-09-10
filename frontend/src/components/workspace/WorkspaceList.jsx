import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchWorkspaces, archiveWorkspace, setWorkspaceSearch, setWorkspaceFilter } from '../../store/slices/workspaceSlice';
import SearchFilterBar from '../common/SearchFilterBar';
import CapacityBar from '../common/CapacityBar';
import WorkspaceForm from './WorkspaceForm';

export default function WorkspaceList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { role } = useSelector((state) => state.auth || {});
  const { items = [], searchQuery = '', filterByStatus = '' } = useSelector((state) => state.workspaces || {});
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchWorkspaces());
  }, [dispatch]);

  // RBAC: Only Project Directors have permission to create workspaces
  const isDirector = role === 'PROJECT_DIRECTOR';

  const filtered = items.filter((ws) => {
    const matchesSearch = !searchQuery || ws.name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !filterByStatus || ws.status === filterByStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>Workspaces</h1>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>Project scopes, capacity limits, and member controls.</p>
        </div>
        {isDirector && (
          <button
            onClick={() => setIsModalOpen(true)}
            style={{ padding: '10px 18px', borderRadius: '8px', background: '#4f46e5', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}
          >
            + New Workspace
          </button>
        )}
      </div>

      <SearchFilterBar
        searchValue={searchQuery}
        onSearchChange={(v) => dispatch(setWorkspaceSearch(v))}
        statusValue={filterByStatus}
        onStatusChange={(v) => dispatch(setWorkspaceFilter(v))}
        onClear={() => {
          dispatch(setWorkspaceSearch(''));
          dispatch(setWorkspaceFilter(''));
        }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {filtered.map((ws) => (
          <div key={ws.id} style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h3
                onClick={() => navigate(`/documents?workspaceId=${ws.id}`)}
                style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#4f46e5', cursor: 'pointer' }}
              >
                {ws.name}
              </h3>
              <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '12px', background: ws.status === 'ACTIVE' ? '#dcfce7' : '#fee2e2', color: ws.status === 'ACTIVE' ? '#166534' : '#991b1b' }}>
                {ws.status}
              </span>
            </div>
            <p style={{ fontSize: '13px', color: '#64748b', margin: '10px 0' }}>{ws.description || 'No description provided.'}</p>
            <CapacityBar current={1} limit={ws.capacityLimit} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>Owner: {ws.ownerUsername || 'director'}</span>
              {isDirector && ws.status === 'ACTIVE' && (
                <button
                  onClick={() => dispatch(archiveWorkspace(ws.id))}
                  style={{ padding: '4px 10px', borderRadius: '6px', background: '#fee2e2', color: '#991b1b', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                >
                  Archive
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && <WorkspaceForm onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}