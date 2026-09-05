import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { saveVersion, fetchVersionHistory } from '../../store/slices/versionSlice';
import { submitDocument } from '../../store/slices/documentSlice';
import { showNotification } from '../NotificationStack';
import ErrorHandler from '../ErrorHandler';

const DocumentEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.auth || {});

  const [document, setDocument] = useState(null);
  const [content, setContent] = useState('');
  const [commitMessage, setCommitMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const isReviewMode = document?.currentStatus === 'IN_REVIEW';
  const isCreator = role === 'CONTENT_CREATOR';

  useEffect(() => {
    const loadDocAndLatestVersion = async () => {
      setLoading(true);
      try {
        const docRes = await axios.get(`/api/documents/${id}`);
        setDocument(docRes.data);

        try {
          const versionsRes = await axios.get(`/api/versions/document/${id}`);
          if (versionsRes.data && versionsRes.data.length > 0) {
            setContent(versionsRes.data[0].contentDelta || '');
          }
        } catch {
          // No versions yet
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load document');
      } finally {
        setLoading(false);
      }
    };
    if (id) loadDocAndLatestVersion();
  }, [id]);

  const handleCommit = async (e) => {
    e.preventDefault();
    if (!commitMessage.trim()) {
      setError('Commit message is required.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const res = await dispatch(
        saveVersion({
          documentId: Number(id),
          contentDelta: content,
          commitMessage: commitMessage.trim()
        })
      ).unwrap();
      showNotification(`Draft version saved successfully.`, 'success');
      setCommitMessage('');
    } catch (err) {
      setError(err?.message || 'Failed to commit draft version');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmitAudit = async () => {
    try {
      await axios.post(`/api/documents/${id}/submit`);
      dispatch(submitDocument(id));
      setDocument((prev) => ({ ...prev, currentStatus: 'IN_REVIEW' }));
      showNotification('Submitted for Quality Audit.', 'success');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit for quality audit');
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" />
        <span>Loading document editor...</span>
      </div>
    );
  }

  return (
    <div className="editor-container">
      <div className="editor-header">
        <div>
          <button
            type="button"
            className="btn-link"
            onClick={() => navigate('/documents')}
          >
            ← Back to Documents
          </button>
          <h1 className="editor-doc-title">{document?.title || `Document #${id}`}</h1>
          <div className="editor-status-row">
            <span className={`status-badge status-${document?.currentStatus?.toLowerCase()}`}>
              {document?.currentStatus}
            </span>
            {isReviewMode && (
              <span className="review-warning-text">
                Document is currently under review. Editing is disabled.
              </span>
            )}
          </div>
        </div>

        <div className="editor-header-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate(`/versions?docId=${id}`)}
          >
            View Version History
          </button>

          {isCreator && document?.currentStatus === 'DRAFT' && (
            <button
              type="button"
              className="btn-accent"
              onClick={handleSubmitAudit}
            >
              Submit for Quality Audit
            </button>
          )}
        </div>
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      <div className="editor-workspace">
        <div className="editor-main">
          <label htmlFor="editor-textarea" className="editor-label">
            Document Content / Draft
          </label>
          <textarea
            id="editor-textarea"
            className="editor-textarea"
            rows="16"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isReviewMode}
            placeholder="Type your document content or Markdown specifications here..."
          />
        </div>

        <div className="editor-sidebar">
          <div className="commit-panel">
            <h3>Commit Version</h3>
            <p className="commit-instructions">
              Save an immutable version snapshot with a commit description.
            </p>

            <form onSubmit={handleCommit}>
              <div className="form-group">
                <label htmlFor="commit-message">Commit Message</label>
                <input
                  id="commit-message"
                  type="text"
                  className="form-input"
                  maxLength={500}
                  placeholder="e.g. Added section 4 on security controls"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  disabled={isReviewMode || saving}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary btn-block"
                disabled={isReviewMode || saving || !content.trim()}
              >
                {saving ? 'Saving Version...' : 'Save New Version'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentEditor;
