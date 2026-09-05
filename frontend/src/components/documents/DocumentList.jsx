import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import SearchFilterBar from '../common/SearchFilterBar';
import EmptyState from '../common/EmptyState';
import ErrorHandler from '../ErrorHandler';
import DocumentForm from './DocumentForm';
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
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);

  const query = new URLSearchParams(location.search);
  const workspaceId = query.get('workspaceId');

  useEffect(() => {
    let isMounted = true;
    const fetchDocs = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents';
        const res = await axios.get(url, {
          params: workspaceId ? { workspaceId } : {}
        });
        if (isMounted) {
          setDocuments(res.data || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || err.message || 'Failed to load documents.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDocs();
    return () => {
      isMounted = false;
    };
  }, [workspaceId]);

  const canCreate = role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR';
  const isCreator = role === 'CONTENT_CREATOR';
  const isDirector = role === 'PROJECT_DIRECTOR';

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch = !search || doc.title?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !statusFilter || doc.currentStatus === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [documents, search, statusFilter]);

  const handleSubmitReview = async (id) => {
    try {
      await axios.post(`/api/documents/${id}/submit`);
      dispatch(submitDocument(id));
      showNotification('Document submitted for quality review.', 'success');
      const res = await axios.get(workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents', {
        params: workspaceId ? { workspaceId } : {}
      });
      setDocuments(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit document');
    }
  };

  const handleRetract = async (id) => {
    try {
      await axios.post(`/api/documents/${id}/retract`);
      dispatch(retractDocument(id));
      showNotification('Review submission retracted.', 'success');
      const res = await axios.get(workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents', {
        params: workspaceId ? { workspaceId } : {}
      });
      setDocuments(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to retract submission');
    }
  };

  const handleArchive = async (id) => {
    if (window.confirm('Are you sure you want to archive this document?')) {
      try {
        await axios.post(`/api/documents/${id}/archive`);
        dispatch(archiveDocument(id));
        showNotification('Document archived.', 'success');
        const res = await axios.get(workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents', {
          params: workspaceId ? { workspaceId } : {}
        });
        setDocuments(res.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to archive document');
      }
    }
  };

  const reloadDocs = async () => {
    try {
      const res = await axios.get(workspaceId ? `/api/documents?workspaceId=${workspaceId}` : '/api/documents', {
        params: workspaceId ? { workspaceId } : {}
      });
      setDocuments(res.data || []);
    } catch {
      // ignore
    }
  };

  return (
    <div className="document-list-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Documents</h1>
          <p className="page-subtitle">
            {workspaceId ? `Filtered by Workspace #${workspaceId}` : 'All repository documents'}
          </p>
        </div>

        {canCreate && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setEditingDoc(null);
              setIsFormOpen(true);
            }}
          >
            + New Document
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
      />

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

      {!loading && filteredDocs.length > 0 && (
        <div className="document-grid">
          {filteredDocs.map((doc) => (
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
                  History
                </button>

                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => navigate(`/documents/${doc.id}/edit`)}
                >
                  Editor
                </button>

                {isCreator && (
                  <>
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

                    {(doc.currentStatus === 'APPROVED' || doc.currentStatus === 'REJECTED') && (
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

                {isDirector && (
                  <button
                    type="button"
                    className="btn-danger btn-sm"
                    onClick={() => handleArchive(doc.id)}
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
          initialData={editingDoc}
          defaultWorkspaceId={workspaceId}
          onClose={() => {
            setIsFormOpen(false);
            setEditingDoc(null);
            reloadDocs();
          }}
        />
      )}
    </div>
  );
};

export default DocumentList;
