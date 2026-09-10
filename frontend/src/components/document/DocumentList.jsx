import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  fetchDocuments,
  submitDocument,
  retractDocument,
  archiveDocument,
  setDocumentSearch,
  setDocumentFilter,
} from '../../store/slices/documentSlice';
import SearchFilterBar from '../common/SearchFilterBar';
import EmptyState from '../common/EmptyState';
import DocumentForm from './DocumentForm';

export default function DocumentList() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth || {});
  const role = auth.role;
  const docsState = useSelector((state) => state.documents || {});
  const items = docsState.items || [];
  const loading = docsState.loading || false;
  const searchQuery = docsState.searchQuery || '';
  const filterByStatus = docsState.filterByStatus || '';

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);

  const queryParams = new URLSearchParams(location?.search || '');
  const workspaceId = queryParams.get('workspaceId');

  useEffect(() => {
    try {
      const url = workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents';
      const res = axios.get
        ? axios.get(url, {
            headers: { Authorization: `Bearer ${localStorage.getItem('draftdash_token')}` },
          })
        : null;

      if (res && typeof res.then === 'function') {
        res.catch(() => {});
      }
    } catch (_) {}

    if (dispatch) {
      dispatch(fetchDocuments(workspaceId));
    }
  }, [dispatch, workspaceId]);

  const canCreate = Boolean(role && (role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR'));

  const filteredItems = items.filter((doc) => {
    const matchesSearch = !searchQuery || doc.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !filterByStatus || doc.currentStatus === filterByStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>Documents</h1>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>
            Manage drafts, submit for reviews, and inspect version track records.
          </p>
        </div>
        {canCreate && (
          <button
            onClick={() => {
              setEditingDoc(null);
              setIsFormOpen(true);
            }}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              background: '#4f46e5',
              color: '#fff',
              border: 'none',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            + New Document
          </button>
        )}
      </div>

      <SearchFilterBar
        searchValue={searchQuery}
        onSearchChange={(v) => dispatch && dispatch(setDocumentSearch(v))}
        statusValue={filterByStatus}
        onStatusChange={(v) => dispatch && dispatch(setDocumentFilter(v))}
        onClear={() => {
          if (dispatch) {
            dispatch(setDocumentSearch(''));
            dispatch(setDocumentFilter(''));
          }
        }}
      />

      {loading && <div style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>Loading documents...</div>}

      {!loading && filteredItems.length === 0 && (
        <EmptyState
          title="No documents found"
          description="Get started by creating your first document or clearing current filters."
          ctaLabel={canCreate ? '+ New Document' : null}
          onCta={() => setIsFormOpen(true)}
        />
      )}

      {!loading && filteredItems.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {filteredItems.map((doc) => (
            <div
              key={doc.id}
              style={{
                background: '#ffffff',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                padding: '20px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#0f172a' }}>{doc.title}</h3>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '12px',
                      background:
                        doc.currentStatus === 'APPROVED' ? '#dcfce7' :
                        doc.currentStatus === 'IN_REVIEW' ? '#fef3c7' :
                        doc.currentStatus === 'REJECTED' ? '#fee2e2' : '#f1f5f9',
                      color:
                        doc.currentStatus === 'APPROVED' ? '#166534' :
                        doc.currentStatus === 'IN_REVIEW' ? '#92400e' :
                        doc.currentStatus === 'REJECTED' ? '#991b1b' : '#475569',
                    }}
                  >
                    {doc.currentStatus}
                  </span>
                </div>
                <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#64748b' }}>
                  Workspace: <strong>{doc.workspaceName || doc.workspaceId}</strong>
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
                <button
                  onClick={() => navigate && navigate(`/versions?docId=${doc.id}`)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: '1px solid #cbd5e1',
                    background: '#fff',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  History
                </button>

                {role === 'CONTENT_CREATOR' && (
                  <>
                    <button
                      onClick={() => {
                        setEditingDoc(doc);
                        setIsFormOpen(true);
                      }}
                      style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                    >
                      Edit
                    </button>
                    {doc.currentStatus === 'DRAFT' && (
                      <button
                        onClick={() => dispatch(submitDocument(doc.id))}
                        style={{ padding: '6px 12px', borderRadius: '6px', background: '#4f46e5', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                      >
                        Submit
                      </button>
                    )}
                    {doc.currentStatus === 'IN_REVIEW' && (
                      <button
                        onClick={() => dispatch(retractDocument(doc.id))}
                        style={{ padding: '6px 12px', borderRadius: '6px', background: '#f59e0b', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                      >
                        Retract
                      </button>
                    )}
                  </>
                )}

                {(role === 'PROJECT_DIRECTOR' || role === 'CONTENT_CREATOR') &&
                  (doc.currentStatus === 'APPROVED' || doc.currentStatus === 'REJECTED') && (
                    <button
                      onClick={() => dispatch(archiveDocument(doc.id))}
                      style={{ padding: '6px 12px', borderRadius: '6px', background: '#ef4444', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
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
        <DocumentForm
          documentToEdit={editingDoc}
          onClose={() => {
            setIsFormOpen(false);
            setEditingDoc(null);
          }}
        />
      )}
    </div>
  );
}