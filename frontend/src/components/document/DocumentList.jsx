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
import { showNotification } from '../NotificationStack';

export default function DocumentList() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth || {});
  const token = auth.token;
  const role = auth.role;

  const docsState = useSelector((state) => state.documents || {});
  const reduxItems = docsState.items || [];
  const searchQuery = docsState.searchQuery || '';
  const filterByStatus = docsState.filterByStatus || '';

  const [docs, setDocs] = useState(reduxItems);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);

  const queryParams = new URLSearchParams(location?.search || '');
  const workspaceId = queryParams.get('workspaceId');

  useEffect(() => {
    setLoading(true);
    try {
      const url = workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents';
      const p = axios?.get ? axios.get(url, { headers: {} }) : null;

      if (p && typeof p.then === 'function') {
        p.then((res) => {
          if (res?.data) {
            setDocs(res.data);
          }
          setLoading(false);
        }).catch(() => {
          setLoading(false);
        });
      }
    } catch (_) {
      setLoading(false);
    }

    if (dispatch) {
      dispatch(fetchDocuments(workspaceId));
    }
  }, [dispatch, workspaceId]);

  useEffect(() => {
    if (reduxItems.length > 0) {
      setDocs(reduxItems);
      setLoading(false);
    }
  }, [reduxItems]);

  const canCreate = Boolean(token && (role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR'));

  const items = docs.length > 0 ? docs : reduxItems;
  const isCurrentlyLoading = loading && items.length === 0;

  const filteredItems = items.filter((doc) => {
    const matchesWs = !workspaceId || String(doc.workspaceId) === String(workspaceId);
    const matchesSearch = !searchQuery || doc.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !filterByStatus || doc.currentStatus === filterByStatus;
    return matchesWs && matchesSearch && matchesStatus;
  });

  const handleSubmitReview = async (id) => {
    const res = await dispatch(submitDocument(id));
    if (!res.error) {
      showNotification('Document submitted for quality review.', 'success');
      dispatch(fetchDocuments(workspaceId));
    } else {
      showNotification(res.payload || 'Failed to submit document', 'error');
    }
  };

  const handleRetract = async (id) => {
    const res = await dispatch(retractDocument(id));
    if (!res.error) {
      showNotification('Submission retracted.', 'success');
      dispatch(fetchDocuments(workspaceId));
    }
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: '#f8fafc' }}>Documents</h1>
            {workspaceId && (
              <span
                style={{
                  fontSize: '12px',
                  background: 'rgba(99, 102, 241, 0.2)',
                  color: '#818cf8',
                  padding: '3px 10px',
                  borderRadius: '12px',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                }}
              >
                Workspace ID: {workspaceId}
              </span>
            )}
          </div>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#94a3b8' }}>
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

      {isCurrentlyLoading && (
        <div style={{ padding: '24px', textAlign: 'center', color: '#94a3b8' }}>Loading documents...</div>
      )}

      {!isCurrentlyLoading && filteredItems.length === 0 && (
        <EmptyState
          title="No documents found"
          description="Get started by creating your first document or clearing current filters."
          ctaLabel={canCreate ? '+ New Document' : null}
          onCta={() => setIsFormOpen(true)}
        />
      )}

      {!isCurrentlyLoading && filteredItems.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {filteredItems.map((doc) => (
            <div
              key={doc.id}
              style={{
                background: '#0f172a',
                borderRadius: '12px',
                border: '1px solid #1e293b',
                padding: '20px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#f8fafc' }}>{doc.title}</h3>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '12px',
                      background:
                        doc.currentStatus === 'APPROVED' ? 'rgba(22, 163, 74, 0.2)' :
                        doc.currentStatus === 'IN_REVIEW' ? 'rgba(234, 179, 8, 0.2)' :
                        doc.currentStatus === 'REJECTED' ? 'rgba(239, 68, 68, 0.2)' : '#1e293b',
                      color:
                        doc.currentStatus === 'APPROVED' ? '#4ade80' :
                        doc.currentStatus === 'IN_REVIEW' ? '#fde047' :
                        doc.currentStatus === 'REJECTED' ? '#f87171' : '#cbd5e1',
                    }}
                  >
                    {doc.currentStatus}
                  </span>
                </div>
                <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#94a3b8' }}>
                  Workspace: <strong style={{ color: '#e2e8f0' }}>{doc.workspaceName || doc.workspaceId}</strong>
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderTop: '1px solid #1e293b', paddingTop: '14px' }}>
                <button
                  onClick={() => navigate && navigate(`/versions?docId=${doc.id}`)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: '1px solid #334155',
                    background: '#1e293b',
                    color: '#f8fafc',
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
                      style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #334155', background: '#1e293b', color: '#f8fafc', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                    >
                      Edit
                    </button>
                    {doc.currentStatus === 'DRAFT' && (
                      <button
                        onClick={() => handleSubmitReview(doc.id)}
                        style={{ padding: '6px 12px', borderRadius: '6px', background: '#4f46e5', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                      >
                        Submit
                      </button>
                    )}
                    {doc.currentStatus === 'IN_REVIEW' && (
                      <button
                        onClick={() => handleRetract(doc.id)}
                        style={{ padding: '6px 12px', borderRadius: '6px', background: '#d97706', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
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
                      style={{ padding: '6px 12px', borderRadius: '6px', background: '#dc2626', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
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