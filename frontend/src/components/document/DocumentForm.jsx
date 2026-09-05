import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { createDocument, updateDocument } from '../../store/slices/documentSlice';
import { showNotification } from '../NotificationStack';

const DocumentForm = ({ initialData = null, defaultWorkspaceId = '', onClose }) => {
  const dispatch = useDispatch();
  const isEditing = Boolean(initialData && initialData.id);

  const [title, setTitle] = useState(initialData?.title || '');
  const [workspaceId, setWorkspaceId] = useState(
    initialData?.workspaceId || defaultWorkspaceId || ''
  );
  const [workspaces, setWorkspaces] = useState([]);
  const [loadingWorkspaces, setLoadingWorkspaces] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const loadWorkspaces = async () => {
      setLoadingWorkspaces(true);
      try {
        const res = await axios.get('/api/workspaces', {});
        if (isMounted) {
          const list = Array.isArray(res.data) ? res.data : [];
          setWorkspaces(list);
          if (!workspaceId && list.length > 0) {
            setWorkspaceId(String(list[0].id));
          }
        }
      } catch (err) {
        // silently fallback
      } finally {
        if (isMounted) setLoadingWorkspaces(false);
      }
    };
    loadWorkspaces();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    if (!isEditing && !workspaceId) {
      setError('Workspace is required.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      if (isEditing) {
        await dispatch(
          updateDocument({ id: initialData.id, dto: { title, workspaceId: Number(workspaceId) } })
        ).unwrap();
        showNotification('Document updated successfully.', 'success');
      } else {
        await dispatch(
          createDocument({ title, workspaceId: Number(workspaceId) })
        ).unwrap();
        showNotification('Document created successfully.', 'success');
      }
      if (onClose) onClose();
    } catch (err) {
      setError(err?.message || 'Failed to save document.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">
            {isEditing ? 'Edit Document' : 'New Document'}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {error && (
          <div className="form-error-banner" role="alert">
            <span>⚠️ {error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="doc-title">Title</label>
            <input
              id="doc-title"
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. System Architecture Specification"
              required
            />
          </div>

          {!isEditing && (
            <div className="form-group">
              <label htmlFor="doc-workspace">Workspace</label>
              <select
                id="doc-workspace"
                className="form-select"
                value={workspaceId}
                onChange={(e) => setWorkspaceId(e.target.value)}
                required
              >
                <option value="">Select a workspace...</option>
                {workspaces.map((ws) => (
                  <option key={ws.id} value={ws.id}>
                    {ws.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              id="doc-submit"
              type="submit"
              role="button"
              className="btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Saving...' : 'Create Document'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DocumentForm;
