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
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: '#f8fafc' }}>Workspaces</h1>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#94a3b8' }}>
            Click on any workspace to inspect and manage its isolated documents.
          </p>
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
          <div
            key={ws.id}
            style={{
              background: '#0f172a',
              borderRadius: '12px',
              border: '1px solid #1e293b',
              padding: '20px',
              transition: 'transform 0.15s ease, border-color 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h3
                onClick={() => navigate(`/documents?workspaceId=${ws.id}`)}
                style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#818cf8', cursor: 'pointer' }}
              >
                {ws.name} →
              </h3>
              <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '12px', background: ws.status === 'ACTIVE' ? 'rgba(22, 163, 74, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: ws.status === 'ACTIVE' ? '#4ade80' : '#f87171' }}>
                {ws.status}
              </span>
            </div>
            <p style={{ fontSize: '13px', color: '#94a3b8', margin: '10px 0' }}>{ws.description || 'No description provided.'}</p>
            <CapacityBar current={1} limit={ws.capacityLimit} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', borderTop: '1px solid #1e293b', paddingTop: '12px' }}>
              <button
                onClick={() => navigate(`/documents?workspaceId=${ws.id}`)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#38bdf8',
                  padding: 0,
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                View Documents
              </button>
              {isDirector && ws.status === 'ACTIVE' && (
                <button
                  onClick={() => dispatch(archiveWorkspace(ws.id))}
                  style={{ padding: '4px 10px', borderRadius: '6px', background: '#dc2626', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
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