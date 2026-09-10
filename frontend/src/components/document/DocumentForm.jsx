import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { createDocument, updateDocument, fetchDocuments } from '../../store/slices/documentSlice';
import { saveVersion, fetchVersionHistory } from '../../store/slices/versionSlice';
import { showNotification } from '../NotificationStack';

export default function DocumentForm({ documentToEdit, onClose }) {
  const [title, setTitle] = useState(documentToEdit ? documentToEdit.title : '');
  const [workspaceId, setWorkspaceId] = useState(documentToEdit ? documentToEdit.workspaceId : '');
  const [content, setContent] = useState('');
  const [initialContent, setInitialContent] = useState('');

  const reduxWorkspaces = useSelector((state) => state.workspaces?.items || []);
  const [workspaces, setWorkspaces] = useState(reduxWorkspaces);
  const dispatch = useDispatch();

  useEffect(() => {
    if (reduxWorkspaces.length > 0 && workspaces.length === 0) {
      setWorkspaces(reduxWorkspaces);
    }

    const token = localStorage.getItem('draftdash_token') || localStorage.getItem('auth_token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const url = 'http://localhost:8080/api/workspaces';

    try {
      const p = axios?.get ? axios.get(url, { headers }) : null;
      if (p && typeof p.then === 'function') {
        p.then((res) => {
          if (res?.data && Array.isArray(res.data) && res.data.length > 0) {
            setWorkspaces(res.data);
          }
        }).catch(() => {
          axios.get('/api/workspaces', { headers }).then((res2) => {
            if (res2?.data && Array.isArray(res2.data)) {
              setWorkspaces(res2.data);
            }
          }).catch(() => {});
        });
      }
    } catch (_) {}

    // Preload latest version content when editing
    if (documentToEdit?.id) {
      axios
        .get(`http://localhost:8080/api/versions/document/${documentToEdit.id}`, { headers })
        .then((res) => {
          if (res.data && res.data.length > 0) {
            const latest = res.data[0];
            setContent(latest.contentDelta || '');
            setInitialContent(latest.contentDelta || '');
          }
        })
        .catch(() => {});
    }
  }, [documentToEdit, reduxWorkspaces]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (documentToEdit) {
      if (dispatch) {
        await dispatch(
          updateDocument({
            id: documentToEdit.id,
            dto: { title, workspaceId: documentToEdit.workspaceId },
          })
        );
        // Automatically create a new version whenever the content or title was altered
        if (content !== initialContent || title !== documentToEdit.title) {
          await dispatch(
            saveVersion({
              documentId: documentToEdit.id,
              contentDelta: content || 'Updated content',
              commitMessage: `Revised: ${title}`,
            })
          );
        }
        dispatch(fetchDocuments(documentToEdit.workspaceId));
      }
      showNotification('Document updated and new version committed.', 'success');
    } else {
      if (dispatch) {
        const created = await dispatch(createDocument({ title, workspaceId: Number(workspaceId) }));
        const newDocId = created?.payload?.id;
        // Automatically generate version v1 on document creation
        if (newDocId) {
          await dispatch(
            saveVersion({
              documentId: newDocId,
              contentDelta: content.trim() ? content : `Draft content for ${title}`,
              commitMessage: 'Initial document draft v1',
            })
          );
        }
        dispatch(fetchDocuments(workspaceId));
      }
      showNotification('Document created with initial version v1.', 'success');
    }
    if (onClose) onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(3, 7, 18, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
    >
      <div
        style={{
          background: '#0f172a',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '560px',
          padding: '28px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
          border: '1px solid #1e293b',
          color: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#f8fafc' }}>
            {documentToEdit ? 'Edit Document' : 'Document Details'}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="doc-title"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}
            >
              Title
            </label>
            <input
              id="doc-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Architecture Specs v1"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#0b0f19',
                color: '#f8fafc',
                fontSize: '14px',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div>
            <label
              htmlFor="doc-workspace"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}
            >
              Workspace
            </label>
            <select
              id="doc-workspace"
              required={!documentToEdit}
              value={workspaceId}
              onChange={(e) => setWorkspaceId(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#0b0f19',
                color: '#f8fafc',
                fontSize: '14px',
                boxSizing: 'border-box',
              }}
            >
              <option value="">Select a workspace</option>
              {workspaces.map((ws) => (
                <option key={ws.id} value={ws.id}>
                  {ws.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="doc-content"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}
            >
              Document Body (Changes auto-create a version)
            </label>
            <textarea
              id="doc-content"
              rows="5"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write or edit content here..."
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#0b0f19',
                color: '#f8fafc',
                fontSize: '14px',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#1e293b',
                color: '#f8fafc',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              id="doc-submit"
              type="submit"
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                background: '#4f46e5',
                color: '#ffffff',
                border: 'none',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Create Document
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}