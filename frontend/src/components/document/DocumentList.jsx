// import React, { useState, useEffect, useMemo } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { useLocation, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { 
//   FileText, 
//   Plus, 
//   Search, 
//   Filter, 
//   History, 
//   Edit3, 
//   Send, 
//   RotateCcw, 
//   Archive, 
//   RefreshCw,
//   LayoutGrid,
//   List,
//   ChevronLeft,
//   ChevronRight
// } from 'lucide-react';
// import SearchFilterBar from '../common/SearchFilterBar';
// import EmptyState from '../common/EmptyState';
// import ErrorHandler from '../ErrorHandler';
// import DocumentForm from './DocumentForm';
// import {
//   submitDocument,
//   retractDocument,
//   archiveDocument
// } from '../../store/slices/documentSlice';
// import { showNotification } from '../NotificationStack';

// const DocumentList = () => {
//   const dispatch = useDispatch();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { role, username } = useSelector((state) => state.auth || {});

//   const [documents, setDocuments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [search, setSearch] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [sortBy, setSortBy] = useState('newest');
//   const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
//   const [currentPage, setCurrentPage] = useState(1);
//   const [isFormOpen, setIsFormOpen] = useState(false);
//   const [editingDoc, setEditingDoc] = useState(null);

//   const itemsPerPage = 8;
//   const query = new URLSearchParams(location.search);
//   const workspaceId = query.get('workspaceId');

//   const fetchDocs = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const url = workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents';
//       const res = await axios.get(url, {
//         params: workspaceId ? { workspaceId } : {}
//       });
//       setDocuments(res.data || []);
//     } catch (err) {
//       setError(err.response?.data?.message || err.message || 'Failed to load documents.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDocs();
//   }, [workspaceId]);

//   const canCreate = role === 'CONTENT_CREATOR';
//   const isCreator = role === 'CONTENT_CREATOR';
//   const isDirector = role === 'PROJECT_DIRECTOR';

//   const filteredDocs = useMemo(() => {
//     let result = documents.filter((doc) => {
//       const matchesSearch = !search || doc.title?.toLowerCase().includes(search.toLowerCase());
//       const matchesStatus = !statusFilter || doc.currentStatus === statusFilter;
//       return matchesSearch && matchesStatus;
//     });

//     if (sortBy === 'title') {
//       result.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
//     } else if (sortBy === 'oldest') {
//       result.sort((a, b) => (a.id || 0) - (b.id || 0));
//     } else {
//       result.sort((a, b) => (b.id || 0) - (a.id || 0));
//     }

//     return result;
//   }, [documents, search, statusFilter, sortBy]);

//   // Pagination calculation
//   const totalPages = Math.ceil(filteredDocs.length / itemsPerPage) || 1;
//   const paginatedDocs = useMemo(() => {
//     const start = (currentPage - 1) * itemsPerPage;
//     return filteredDocs.slice(start, start + itemsPerPage);
//   }, [filteredDocs, currentPage]);

//   const handleSubmitReview = async (id) => {
//     try {
//       await dispatch(submitDocument(id)).unwrap();
//       showNotification('Document submitted for quality review.', 'success');
//       fetchDocs();
//     } catch (err) {
//       setError(err?.response?.data?.message || err?.message || 'Failed to submit document');
//     }
//   };

//   const handleRetract = async (id) => {
//     try {
//       await dispatch(retractDocument(id)).unwrap();
//       showNotification('Review submission retracted.', 'success');
//       fetchDocs();
//     } catch (err) {
//       setError(err?.response?.data?.message || err?.message || 'Failed to retract submission');
//     }
//   };

//   const handleArchive = async (id) => {
//     if (window.confirm('Are you sure you want to archive this document?')) {
//       try {
//         await dispatch(archiveDocument(id)).unwrap();
//         showNotification('Document archived.', 'success');
//         fetchDocs();
//       } catch (err) {
//         setError(err?.response?.data?.message || err?.message || 'Failed to archive document');
//       }
//     }
//   };

//   return (
//     <div className="document-list-container">
//       <div className="page-header">
//         <div>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
//             <div className="logo-badge" style={{ width: '44px', height: '44px', fontSize: '1.25rem', margin: 0 }}>
//               <FileText size={24} />
//             </div>
//             <div>
//               <h1 className="page-title" style={{ margin: 0, fontSize: '1.85rem' }}>Documents</h1>
//               <p className="page-subtitle" style={{ margin: '0.2rem 0 0' }}>
//                 {workspaceId ? `Filtered by Workspace #${workspaceId}` : 'Enterprise document repository & security audit trail'}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
//           <button
//             type="button"
//             className="btn-secondary btn-sm"
//             onClick={fetchDocs}
//             title="Refresh documents list"
//           >
//             <RefreshCw size={15} /> Refresh
//           </button>

//           {canCreate && (
//             <button
//               type="button"
//               className="btn-primary"
//               onClick={() => {
//                 setEditingDoc(null);
//                 setIsFormOpen(true);
//               }}
//             >
//               <Plus size={18} /> New Document
//             </button>
//           )}
//         </div>
//       </div>

//       <ErrorHandler message={error} onDismiss={() => setError(null)} />

//       {error && (
//         <div style={{ marginBottom: '1.5rem' }}>
//           <button type="button" className="btn-secondary btn-sm" onClick={fetchDocs}>
//             <RefreshCw size={14} /> Retry Loading Documents
//           </button>
//         </div>
//       )}

//       {/* Search, Filter, Sort, View Controls */}
//       <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
//         <SearchFilterBar
//           searchValue={search}
//           statusValue={statusFilter}
//           onSearchChange={(val) => { setSearch(val); setCurrentPage(1); }}
//           onStatusChange={(val) => { setStatusFilter(val); setCurrentPage(1); }}
//           onClear={() => {
//             setSearch('');
//             setStatusFilter('');
//             setCurrentPage(1);
//           }}
//         />

//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
//             <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Sort by:</span>
//             <select
//               className="form-select"
//               style={{ width: '170px', padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value)}
//             >
//               <option value="newest">Newest First</option>
//               <option value="oldest">Oldest First</option>
//               <option value="title">Title (A-Z)</option>
//             </select>
//           </div>

//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
//             <button
//               type="button"
//               className={`btn-secondary btn-sm ${viewMode === 'cards' ? 'active-view' : ''}`}
//               onClick={() => setViewMode('cards')}
//               title="Grid Cards View"
//             >
//               <LayoutGrid size={15} /> Grid
//             </button>
//             <button
//               type="button"
//               className={`btn-secondary btn-sm ${viewMode === 'table' ? 'active-view' : ''}`}
//               onClick={() => setViewMode('table')}
//               title="Table View"
//             >
//               <List size={15} /> Table
//             </button>
//           </div>
//         </div>
//       </div>

//       {loading && (
//         <div className="loading-state">
//           <div className="spinner" />
//           <span>Loading documents...</span>
//         </div>
//       )}

//       {!loading && filteredDocs.length === 0 && (
//         <EmptyState
//           title="No documents found"
//           description="There are no documents matching your criteria."
//           ctaLabel={canCreate ? '+ Create Document' : undefined}
//           onCta={canCreate ? () => setIsFormOpen(true) : undefined}
//         />
//       )}

//       {!loading && filteredDocs.length > 0 && viewMode === 'cards' && (
//         <div className="document-grid">
//           {paginatedDocs.map((doc) => (
//             <div key={doc.id} className="document-card">
//               <div className="doc-card-header">
//                 <span className={`status-badge status-${doc.currentStatus?.toLowerCase()}`}>
//                   {doc.currentStatus}
//                 </span>
//                 <span className="doc-workspace-tag">
//                   {doc.workspaceName || `WS #${doc.workspaceId}`}
//                 </span>
//               </div>

//               <h3 className="doc-title">{doc.title}</h3>
//               <p className="doc-meta">
//                 Author: <strong>{doc.createdByUsername || 'Unknown'}</strong>
//               </p>

//               <div className="doc-actions">
//                 <button
//                   type="button"
//                   className="btn-secondary btn-sm"
//                   onClick={() => navigate(`/versions?docId=${doc.id}`)}
//                 >
//                   <History size={14} /> History
//                 </button>

//                 {isCreator && (
//                   <>
//                     <button
//                       type="button"
//                       className="btn-secondary btn-sm"
//                       onClick={() => navigate(`/documents/${doc.id}/edit`)}
//                     >
//                       <Edit3 size={14} /> Editor
//                     </button>

//                     <button
//                       type="button"
//                       className="btn-secondary btn-sm"
//                       onClick={() => {
//                         setEditingDoc(doc);
//                         setIsFormOpen(true);
//                       }}
//                     >
//                       Edit
//                     </button>

//                     {doc.currentStatus === 'DRAFT' && (
//                       <button
//                         type="button"
//                         className="btn-accent btn-sm"
//                         onClick={() => handleSubmitReview(doc.id)}
//                       >
//                         <Send size={14} /> Submit
//                       </button>
//                     )}

//                     {doc.currentStatus === 'IN_REVIEW' && (
//                       <button
//                         type="button"
//                         className="btn-warning btn-sm"
//                         onClick={() => handleRetract(doc.id)}
//                       >
//                         <RotateCcw size={14} /> Retract
//                       </button>
//                     )}

//                     {(doc.currentStatus === 'APPROVED' || doc.currentStatus === 'REJECTED') && (
//                       <button
//                         type="button"
//                         className="btn-danger btn-sm"
//                         onClick={() => handleArchive(doc.id)}
//                       >
//                         <Archive size={14} /> Archive
//                       </button>
//                     )}
//                   </>
//                 )}

//                 {isDirector && (
//                   <button
//                     type="button"
//                     className="btn-danger btn-sm"
//                     onClick={() => handleArchive(doc.id)}
//                   >
//                     <Archive size={14} /> Archive
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {!loading && filteredDocs.length > 0 && viewMode === 'table' && (
//         <div className="content-card" style={{ padding: 0, overflow: 'hidden' }}>
//           <table className="data-table">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Title</th>
//                 <th>Status</th>
//                 <th>Workspace</th>
//                 <th>Author</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {paginatedDocs.map((doc) => (
//                 <tr key={doc.id}>
//                   <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>#{doc.id}</td>
//                   <td><strong>{doc.title}</strong></td>
//                   <td>
//                     <span className={`status-badge status-${doc.currentStatus?.toLowerCase()}`}>
//                       {doc.currentStatus}
//                     </span>
//                   </td>
//                   <td><span className="doc-workspace-tag">{doc.workspaceName || `WS #${doc.workspaceId}`}</span></td>
//                   <td>@{doc.createdByUsername || 'Unknown'}</td>
//                   <td>
//                     <div style={{ display: 'flex', gap: '0.4rem' }}>
//                       <button
//                         type="button"
//                         className="btn-secondary btn-sm"
//                         onClick={() => navigate(`/versions?docId=${doc.id}`)}
//                       >
//                         History
//                       </button>
//                       {isCreator && (
//                         <>
//                           <button
//                             type="button"
//                             className="btn-secondary btn-sm"
//                             onClick={() => navigate(`/documents/${doc.id}/edit`)}
//                           >
//                             Editor
//                           </button>
//                           {doc.currentStatus === 'DRAFT' && (
//                             <button
//                               type="button"
//                               className="btn-accent btn-sm"
//                               onClick={() => handleSubmitReview(doc.id)}
//                             >
//                               Submit
//                             </button>
//                           )}
//                           {doc.currentStatus === 'IN_REVIEW' && (
//                             <button
//                               type="button"
//                               className="btn-warning btn-sm"
//                               onClick={() => handleRetract(doc.id)}
//                             >
//                               Retract
//                             </button>
//                           )}
//                           {(doc.currentStatus === 'APPROVED' || doc.currentStatus === 'REJECTED') && (
//                             <button
//                               type="button"
//                               className="btn-danger btn-sm"
//                               onClick={() => handleArchive(doc.id)}
//                             >
//                               Archive
//                             </button>
//                           )}
//                         </>
//                       )}
//                       {isDirector && (doc.currentStatus === 'APPROVED' || doc.currentStatus === 'REJECTED') && (
//                         <button
//                           type="button"
//                           className="btn-danger btn-sm"
//                           onClick={() => handleArchive(doc.id)}
//                         >
//                           Archive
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

//       {/* Pagination Controls */}
//       {filteredDocs.length > itemsPerPage && (
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
//           <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
//             Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredDocs.length)} of {filteredDocs.length} documents
//           </span>
//           <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
//             <button
//               type="button"
//               className="btn-secondary btn-sm"
//               onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//               disabled={currentPage === 1}
//             >
//               <ChevronLeft size={15} /> Prev
//             </button>
//             <span style={{ fontSize: '0.85rem', fontWeight: 700, padding: '0.35rem 0.75rem', fontFamily: 'var(--font-mono)' }}>
//               {currentPage} / {totalPages}
//             </span>
//             <button
//               type="button"
//               className="btn-secondary btn-sm"
//               onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
//               disabled={currentPage === totalPages}
//             >
//               Next <ChevronRight size={15} />
//             </button>
//           </div>
//         </div>
//       )}

//       {isFormOpen && (
//         <DocumentForm
//           initialData={editingDoc}
//           defaultWorkspaceId={workspaceId}
//           onCreated={fetchDocs}
//           onClose={() => {
//             setIsFormOpen(false);
//             setEditingDoc(null);
//             fetchDocs();
//           }}
//         />
//       )}
//     </div>
//   );
// };

// export default DocumentList;

import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  History, 
  Edit3, 
  Send, 
  RotateCcw, 
  Archive, 
  RefreshCw,
  LayoutGrid,
  List,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import SearchFilterBar from '../common/SearchFilterBar';
import EmptyState from '../common/EmptyState';
import ErrorHandler from '../ErrorHandler';
import DocumentForm from '../documents/DocumentForm';
import {
  submitDocument,
  retractDocument,
  archiveDocument
} from '../../store/slices/documentSlice';
import { showNotification } from '../NotificationStack';

const DocumentList = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { role, username } = useSelector((state) => state.auth || {});

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);

  const itemsPerPage = 8;
  const query = new URLSearchParams(location.search);
  const workspaceId = query.get('workspaceId');

  const fetchDocs = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents';
      const res = await axios.get(url, {
        params: workspaceId ? { workspaceId } : {}
      });
      setDocuments(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load documents.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, [workspaceId]);

  const canCreate = role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR';
  const isCreator = role === 'CONTENT_CREATOR';
  const isDirector = role === 'PROJECT_DIRECTOR';
  const canManageDoc = role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR';

  const filteredDocs = useMemo(() => {
    let result = documents.filter((doc) => {
      const matchesSearch = !search || doc.title?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !statusFilter || doc.currentStatus === statusFilter;
      return matchesSearch && matchesStatus;
    });

    if (sortBy === 'title') {
      result.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => (a.id || 0) - (b.id || 0));
    } else {
      result.sort((a, b) => (b.id || 0) - (a.id || 0));
    }

    return result;
  }, [documents, search, statusFilter, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredDocs.length / itemsPerPage) || 1;
  const paginatedDocs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredDocs.slice(start, start + itemsPerPage);
  }, [filteredDocs, currentPage]);

  const handleSubmitReview = async (id) => {
    try {
      await dispatch(submitDocument(id)).unwrap();
      showNotification('Document submitted for quality review.', 'success');
      fetchDocs();
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to submit document');
    }
  };

  const handleRetract = async (id) => {
    try {
      await dispatch(retractDocument(id)).unwrap();
      showNotification('Review submission retracted.', 'success');
      fetchDocs();
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to retract submission');
    }
  };

  const handleArchive = async (id) => {
    if (window.confirm('Are you sure you want to archive this document?')) {
      try {
        await dispatch(archiveDocument(id)).unwrap();
        showNotification('Document archived.', 'success');
        fetchDocs();
      } catch (err) {
        setError(err?.response?.data?.message || err?.message || 'Failed to archive document');
      }
    }
  };

  return (
    <div className="document-list-container">
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div className="logo-badge" style={{ width: '44px', height: '44px', fontSize: '1.25rem', margin: 0 }}>
              <FileText size={24} />
            </div>
            <div>
              <h1 className="page-title" style={{ margin: 0, fontSize: '1.85rem' }}>Documents</h1>
              <p className="page-subtitle" style={{ margin: '0.2rem 0 0' }}>
                {workspaceId ? `Filtered by Workspace #${workspaceId}` : 'Enterprise document repository & security audit trail'}
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={fetchDocs}
            title="Refresh documents list"
          >
            <RefreshCw size={15} /> Refresh
          </button>

          {canCreate && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setEditingDoc(null);
                setIsFormOpen(true);
              }}
            >
              <Plus size={18} /> New Document
            </button>
          )}
        </div>
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      {error && (
        <div style={{ marginBottom: '1.5rem' }}>
          <button type="button" className="btn-secondary btn-sm" onClick={fetchDocs}>
            <RefreshCw size={14} /> Retry Loading Documents
          </button>
        </div>
      )}

      {/* Search, Filter, Sort, View Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
        <SearchFilterBar
          searchValue={search}
          statusValue={statusFilter}
          onSearchChange={(val) => { setSearch(val); setCurrentPage(1); }}
          onStatusChange={(val) => { setStatusFilter(val); setCurrentPage(1); }}
          onClear={() => {
            setSearch('');
            setStatusFilter('');
            setCurrentPage(1);
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Sort by:</span>
            <select
              className="form-select"
              style={{ width: '170px', padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className={`btn-secondary btn-sm ${viewMode === 'cards' ? 'active-view' : ''}`}
              onClick={() => setViewMode('cards')}
              title="Grid Cards View"
            >
              <LayoutGrid size={15} /> Grid
            </button>
            <button
              type="button"
              className={`btn-secondary btn-sm ${viewMode === 'table' ? 'active-view' : ''}`}
              onClick={() => setViewMode('table')}
              title="Table View"
            >
              <List size={15} /> Table
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          <span>Loading documents...</span>
        </div>
      )}

      {!loading && filteredDocs.length === 0 && (
        <EmptyState
          title="No documents found"
          description="There are no documents matching your criteria."
          ctaLabel={canCreate ? '+ Create Document' : undefined}
          onCta={canCreate ? () => setIsFormOpen(true) : undefined}
        />
      )}

      {!loading && filteredDocs.length > 0 && viewMode === 'cards' && (
        <div className="document-grid">
          {paginatedDocs.map((doc) => (
            <div key={doc.id} className="document-card">
              <div className="doc-card-header">
                <span className={`status-badge status-${doc.currentStatus?.toLowerCase()}`}>
                  {doc.currentStatus}
                </span>
                <span className="doc-workspace-tag">
                  {doc.workspaceName || `WS #${doc.workspaceId}`}
                </span>
              </div>

              <h3 className="doc-title">{doc.title}</h3>
              <p className="doc-meta">
                Author: <strong>{doc.createdByUsername || 'Unknown'}</strong>
              </p>

              <div className="doc-actions">
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => navigate(`/versions?docId=${doc.id}`)}
                >
                  <History size={14} /> History
                </button>

                {canManageDoc && (
                  <>
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() => navigate(`/documents/${doc.id}/edit`)}
                    >
                      <Edit3 size={14} /> Editor
                    </button>

                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() => {
                        setEditingDoc(doc);
                        setIsFormOpen(true);
                      }}
                    >
                      Edit
                    </button>

                    {doc.currentStatus === 'DRAFT' && (
                      <button
                        type="button"
                        className="btn-accent btn-sm"
                        onClick={() => handleSubmitReview(doc.id)}
                      >
                        <Send size={14} /> Submit
                      </button>
                    )}

                    {doc.currentStatus === 'IN_REVIEW' && (
                      <button
                        type="button"
                        className="btn-warning btn-sm"
                        onClick={() => handleRetract(doc.id)}
                      >
                        <RotateCcw size={14} /> Retract
                      </button>
                    )}

                    {(doc.currentStatus === 'APPROVED' || doc.currentStatus === 'REJECTED') && isDirector && (
                      <button
                        type="button"
                        className="btn-danger btn-sm"
                        onClick={() => handleArchive(doc.id)}
                      >
                        <Archive size={14} /> Archive
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredDocs.length > 0 && viewMode === 'table' && (
        <div className="content-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Status</th>
                <th>Workspace</th>
                <th>Author</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDocs.map((doc) => (
                <tr key={doc.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>#{doc.id}</td>
                  <td><strong>{doc.title}</strong></td>
                  <td>
                    <span className={`status-badge status-${doc.currentStatus?.toLowerCase()}`}>
                      {doc.currentStatus}
                    </span>
                  </td>
                  <td><span className="doc-workspace-tag">{doc.workspaceName || `WS #${doc.workspaceId}`}</span></td>
                  <td>@{doc.createdByUsername || 'Unknown'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        onClick={() => navigate(`/versions?docId=${doc.id}`)}
                      >
                        History
                      </button>
                      {canManageDoc && (
                        <>
                          <button
                            type="button"
                            className="btn-secondary btn-sm"
                            onClick={() => navigate(`/documents/${doc.id}/edit`)}
                          >
                            Editor
                          </button>
                          {doc.currentStatus === 'DRAFT' && (
                            <button
                              type="button"
                              className="btn-accent btn-sm"
                              onClick={() => handleSubmitReview(doc.id)}
                            >
                              Submit
                            </button>
                          )}
                          {doc.currentStatus === 'IN_REVIEW' && (
                            <button
                              type="button"
                              className="btn-warning btn-sm"
                              onClick={() => handleRetract(doc.id)}
                            >
                              Retract
                            </button>
                          )}
                          {(doc.currentStatus === 'APPROVED' || doc.currentStatus === 'REJECTED') && isDirector && (
                            <button
                              type="button"
                              className="btn-danger btn-sm"
                              onClick={() => handleArchive(doc.id)}
                            >
                              Archive
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Controls */}
      {filteredDocs.length > itemsPerPage && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredDocs.length)} of {filteredDocs.length} documents
          </span>
          <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={15} /> Prev
            </button>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, padding: '0.35rem 0.75rem', fontFamily: 'var(--font-mono)' }}>
              {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}

      {isFormOpen && (
        <DocumentForm
          initialData={editingDoc}
          defaultWorkspaceId={workspaceId}
          onCreated={fetchDocs}
          onClose={() => {
            setIsFormOpen(false);
            setEditingDoc(null);
            fetchDocs();
          }}
        />
      )}
    </div>
  );
};

export default DocumentList;