// import React, { useState, useEffect, useMemo } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { archiveWorkspace } from '../../store/slices/workspaceSlice';
// import SearchFilterBar from '../common/SearchFilterBar';
// import EmptyState from '../common/EmptyState';
// import ErrorHandler from '../ErrorHandler';
// import CapacityBar from '../common/CapacityBar';
// import WorkspaceForm from './WorkspaceForm';
// import { showNotification } from '../NotificationStack';

// const WorkspaceList = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { role } = useSelector((state) => state.auth || {});

//   const [workspaces, setWorkspaces] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [search, setSearch] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [isFormOpen, setIsFormOpen] = useState(false);

//   const canCreate = role === 'PROJECT_DIRECTOR';
//   const isDirector = role === 'PROJECT_DIRECTOR';

//   const loadWorkspaces = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await axios.get('/api/workspaces');
//       setWorkspaces(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to load workspaces.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadWorkspaces();
//   }, []);

//   const filteredWorkspaces = useMemo(() => {
//     return workspaces.filter((ws) => {
//       const matchesSearch = !search || ws.name?.toLowerCase().includes(search.toLowerCase());
//       const matchesStatus = !statusFilter || ws.status === statusFilter;
//       return matchesSearch && matchesStatus;
//     });
//   }, [workspaces, search, statusFilter]);

//   const handleArchive = async (id, name) => {
//     if (window.confirm(`Are you sure you want to archive workspace "${name}"?`)) {
//       try {
//         await dispatch(archiveWorkspace(id)).unwrap();
//         showNotification(`Workspace "${name}" archived.`, 'success');
//         loadWorkspaces();
//       } catch (err) {
//         setError(err?.message || 'Failed to archive workspace');
//       }
//     }
//   };

//   return (
//     <div className="workspace-list-container">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Workspaces</h1>
//           <p className="page-subtitle">Collaborative spaces for team documentation</p>
//         </div>

//         {canCreate && (
//           <button
//             type="button"
//             className="btn-primary"
//             onClick={() => setIsFormOpen(true)}
//           >
//             + New Workspace
//           </button>
//         )}
//       </div>

//       <ErrorHandler message={error} onDismiss={() => setError(null)} />

//       <SearchFilterBar
//         searchValue={search}
//         statusValue={statusFilter}
//         onSearchChange={setSearch}
//         onStatusChange={setStatusFilter}
//         onClear={() => {
//           setSearch('');
//           setStatusFilter('');
//         }}
//         searchPlaceholder="Search by workspace name..."
//       />

//       {loading && (
//         <div className="loading-state">
//           <div className="spinner" />
//           <span>Loading workspaces...</span>
//         </div>
//       )}

//       {!loading && filteredWorkspaces.length === 0 && (
//         <EmptyState
//           title="No workspaces found"
//           description="Create your first collaborative workspace."
//           ctaLabel={canCreate ? '+ New Workspace' : undefined}
//           onCta={canCreate ? () => setIsFormOpen(true) : undefined}
//         />
//       )}

//       {!loading && filteredWorkspaces.length > 0 && (
//         <div className="workspace-grid">
//           {filteredWorkspaces.map((ws) => (
//             <div key={ws.id} className="workspace-card">
//               <div className="ws-card-header">
//                 <span className={`status-badge status-${ws.status?.toLowerCase() || 'active'}`}>
//                   {ws.status || 'ACTIVE'}
//                 </span>
//                 <span className="ws-owner">Owner: @{ws.ownerUsername || 'director'}</span>
//               </div>

//               <h3 className="ws-name">
//                 <Link to={`/workspaces/${ws.id}`} className="workspace-link">
//                   {ws.name}
//                 </Link>
//               </h3>

//               <p className="ws-description">
//                 {ws.description || 'No description provided.'}
//               </p>

//               <div className="ws-capacity-wrap">
//                 <CapacityBar
//                   current={ws.memberCount || 1}
//                   limit={ws.capacityLimit || 10}
//                 />
//               </div>

//               <div className="ws-card-footer">
//                 <Link to={`/documents?workspaceId=${ws.id}`} className="btn-secondary btn-sm">
//                   View Documents
//                 </Link>

//                 {isDirector && ws.status !== 'ARCHIVED' && (
//                   <button
//                     type="button"
//                     className="btn-danger btn-sm"
//                     onClick={() => handleArchive(ws.id, ws.name)}
//                   >
//                     Archive
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {isFormOpen && (
//         <WorkspaceForm
//           onClose={() => setIsFormOpen(false)}
//           onCreated={loadWorkspaces}
//         />
//       )}
//     </div>
//   );
// };

// export default WorkspaceList;

import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { archiveWorkspace } from '../../store/slices/workspaceSlice';
import SearchFilterBar from '../common/SearchFilterBar';
import EmptyState from '../common/EmptyState';
import ErrorHandler from '../ErrorHandler';
import CapacityBar from '../common/CapacityBar';
import WorkspaceForm from './WorkspaceForm';
import { showNotification } from '../NotificationStack';

const WorkspaceList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { role } = useSelector((state) => state.auth || {});

  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);

  const canCreate = role === 'PROJECT_DIRECTOR';
  const isDirector = role === 'PROJECT_DIRECTOR';

  const loadWorkspaces = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get('/api/workspaces');
      setWorkspaces(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load workspaces.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkspaces();
  }, []);

  const filteredWorkspaces = useMemo(() => {
    return workspaces.filter((ws) => {
      const matchesSearch = !search || ws.name?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !statusFilter || ws.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [workspaces, search, statusFilter]);

  const handleArchive = async (id, name) => {
    if (window.confirm(`Are you sure you want to archive workspace "${name}"?`)) {
      try {
        await dispatch(archiveWorkspace(id)).unwrap();
        showNotification(`Workspace "${name}" archived.`, 'success');
        loadWorkspaces();
      } catch (err) {
        setError(err?.message || 'Failed to archive workspace');
      }
    }
  };

  return (
    <div className="workspace-list-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Workspaces</h1>
          <p className="page-subtitle">Collaborative spaces for team documentation</p>
        </div>

        {canCreate && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => setIsFormOpen(true)}
          >
            + New Workspace
          </button>
        )}
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      <SearchFilterBar
        searchValue={search}
        statusValue={statusFilter}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onClear={() => {
          setSearch('');
          setStatusFilter('');
        }}
        searchPlaceholder="Search by workspace name..."
      />

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading workspaces...</span>
        </div>
      )}

      {!loading && filteredWorkspaces.length === 0 && (
        <EmptyState
          title="No workspaces found"
          description="Create your first collaborative workspace."
          ctaLabel={canCreate ? '+ New Workspace' : undefined}
          onCta={canCreate ? () => setIsFormOpen(true) : undefined}
        />
      )}

      {!loading && filteredWorkspaces.length > 0 && (
        <div className="workspace-grid">
          {filteredWorkspaces.map((ws) => (
            <div key={ws.id} className="workspace-card">
              <div className="ws-card-header">
                <span className={`status-badge status-${ws.status?.toLowerCase() || 'active'}`}>
                  {ws.status || 'ACTIVE'}
                </span>
                <span className="ws-owner">Owner: @{ws.ownerUsername || 'director'}</span>
              </div>

              <h3 className="ws-name">
                <Link to={`/workspaces/${ws.id}`} className="workspace-link">
                  {ws.name}
                </Link>
              </h3>

              <p className="ws-description">
                {ws.description || 'No description provided.'}
              </p>

              <div className="ws-capacity-wrap">
                <CapacityBar
                  current={ws.memberCount || 1}
                  limit={ws.capacityLimit || 10}
                />
              </div>

              <div className="ws-card-footer">
                <Link to={`/documents?workspaceId=${ws.id}`} className="btn-secondary btn-sm">
                  View Documents
                </Link>

                {isDirector && ws.status !== 'ARCHIVED' && (
                  <button
                    type="button"
                    className="btn-danger btn-sm"
                    onClick={() => handleArchive(ws.id, ws.name)}
                  >
                    Archive
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {isFormOpen && (
        <WorkspaceForm
          onClose={() => setIsFormOpen(false)}
          onCreated={loadWorkspaces}
        />
      )}
    </div>
  );
};

export default WorkspaceList;