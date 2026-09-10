// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import axios from 'axios';
// import { ArrowLeft, Save, Send, History, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
// import { saveVersion, fetchVersionHistory } from '../../store/slices/versionSlice';
// import { submitDocument } from '../../store/slices/documentSlice';
// import { showNotification } from '../NotificationStack';
// import ErrorHandler from '../ErrorHandler';

// const DocumentEditor = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { role } = useSelector((state) => state.auth || {});

//   const [document, setDocument] = useState(null);
//   const [content, setContent] = useState('');
//   const [commitMessage, setCommitMessage] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState(null);

//   const isReviewMode = document?.currentStatus === 'IN_REVIEW';
//   const isCreator = role === 'CONTENT_CREATOR';

//   useEffect(() => {
//     const loadDocAndLatestVersion = async () => {
//       setLoading(true);
//       try {
//         const docRes = await axios.get(`/api/documents/${id}`);
//         setDocument(docRes.data);

//         try {
//           const versionsRes = await axios.get(`/api/versions/document/${id}`);
//           if (versionsRes.data && versionsRes.data.length > 0) {
//             setContent(versionsRes.data[0].contentDelta || '');
//           }
//         } catch {
//           // No versions yet
//         }
//       } catch (err) {
//         setError(err.response?.data?.message || 'Failed to load document');
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (id) loadDocAndLatestVersion();
//   }, [id]);

//   const handleCommit = async (e) => {
//     e.preventDefault();
//     if (!commitMessage.trim()) {
//       setError('Commit message is required.');
//       return;
//     }

//     setSaving(true);
//     setError(null);
//     try {
//       const res = await dispatch(
//         saveVersion({
//           documentId: Number(id),
//           contentDelta: content,
//           commitMessage: commitMessage.trim()
//         })
//       ).unwrap();
//       showNotification(`Draft version saved successfully.`, 'success');
//       setCommitMessage('');
//     } catch (err) {
//       setError(err?.message || 'Failed to commit draft version');
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleSubmitAudit = async () => {
//     try {
//       await dispatch(submitDocument(id)).unwrap();
//       setDocument((prev) => ({ ...prev, currentStatus: 'IN_REVIEW' }));
//       showNotification('Submitted for Quality Audit.', 'success');
//     } catch (err) {
//       setError(err?.response?.data?.message || err?.message || 'Failed to submit for quality audit');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="loading-state">
//         <div className="spinner" />
//         <span>Loading document editor...</span>
//       </div>
//     );
//   }

//   const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
//   const charCount = content.length;

//   return (
//     <div className="editor-container">
//       <div className="editor-header">
//         <div>
//           <button
//             type="button"
//             className="btn-link"
//             onClick={() => navigate('/documents')}
//           >
//             <ArrowLeft size={16} /> Back to Documents
//           </button>
//           <h1 className="editor-doc-title">{document?.title || `Document #${id}`}</h1>
//           <div className="editor-status-row" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.35rem' }}>
//             <span className={`status-badge status-${document?.currentStatus?.toLowerCase()}`}>
//               {document?.currentStatus}
//             </span>
//             {isReviewMode && (
//               <span className="review-warning-text" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#38bdf8', fontSize: '0.85rem' }}>
//                 <AlertTriangle size={15} /> Document is currently under review. Editing is locked.
//               </span>
//             )}
//           </div>
//         </div>

//         <div className="editor-header-actions" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
//           <button
//             type="button"
//             className="btn-secondary"
//             onClick={() => navigate(`/versions?docId=${id}`)}
//           >
//             <History size={16} /> View Version History
//           </button>

//           {isCreator && document?.currentStatus === 'DRAFT' && (
//             <button
//               type="button"
//               className="btn-accent"
//               onClick={handleSubmitAudit}
//             >
//               <Send size={16} /> Submit for Quality Audit
//             </button>
//           )}
//         </div>
//       </div>

//       <ErrorHandler message={error} onDismiss={() => setError(null)} />

//       <div className="editor-workspace" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.75rem' }}>
//         <div className="editor-main" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <label htmlFor="editor-textarea" className="editor-label" style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
//               Document Content / Draft Editor
//             </label>
//             <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
//               {wordCount} words | {charCount} characters
//             </div>
//           </div>
//           <textarea
//             id="editor-textarea"
//             className="editor-textarea"
//             rows="18"
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//             disabled={isReviewMode || !isCreator}
//             placeholder="Type your document content or Markdown specifications here..."
//             style={{
//               width: '100%',
//               padding: '1.25rem',
//               backgroundColor: 'var(--bg-input)',
//               border: '1px solid var(--border-subtle)',
//               borderRadius: 'var(--radius-md)',
//               color: 'var(--text-primary)',
//               fontFamily: 'var(--font-mono)',
//               fontSize: '0.95rem',
//               lineHeight: 1.6,
//               resize: 'vertical',
//               outline: 'none'
//             }}
//           />
//         </div>

//         <div className="editor-sidebar">
//           {isCreator ? (
//             <div className="commit-panel content-card" style={{ padding: '1.5rem' }}>
//               <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
//                 <Save size={18} color="#818cf8" />
//                 <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Commit Version</h3>
//               </div>
//               <p className="commit-instructions" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
//                 Save an immutable version snapshot with a concise commit description.
//               </p>

//               <form onSubmit={handleCommit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
//                 <div className="form-group">
//                   <label htmlFor="commit-message">Commit Message</label>
//                   <input
//                     id="commit-message"
//                     type="text"
//                     className="form-input"
//                     maxLength={500}
//                     placeholder="e.g. Added section 4 on security controls"
//                     value={commitMessage}
//                     onChange={(e) => setCommitMessage(e.target.value)}
//                     disabled={isReviewMode || saving}
//                     required
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="btn-primary btn-block"
//                   disabled={isReviewMode || saving || !content.trim()}
//                 >
//                   <Save size={16} />
//                   {saving ? 'Saving Version...' : 'Save New Version'}
//                 </button>
//               </form>
//             </div>
//           ) : (
//             <div className="commit-panel content-card" style={{ padding: '1.5rem' }}>
//               <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text-primary)' }}>Read-Only View</h3>
//               <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
//                 Only the designated Content Creator can edit content and commit new versions.
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DocumentEditor;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { ArrowLeft, Save, Send, History, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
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
  const canEdit = role === 'CONTENT_CREATOR' || role === 'PROJECT_DIRECTOR';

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
      await dispatch(submitDocument(id)).unwrap();
      setDocument((prev) => ({ ...prev, currentStatus: 'IN_REVIEW' }));
      showNotification('Submitted for Quality Audit.', 'success');
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to submit for quality audit');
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

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className="editor-container">
      <div className="editor-header">
        <div>
          <button
            type="button"
            className="btn-link"
            onClick={() => navigate('/documents')}
          >
            <ArrowLeft size={16} /> Back to Documents
          </button>
          <h1 className="editor-doc-title">{document?.title || `Document #${id}`}</h1>
          <div className="editor-status-row" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.35rem' }}>
            <span className={`status-badge status-${document?.currentStatus?.toLowerCase()}`}>
              {document?.currentStatus}
            </span>
            {isReviewMode && (
              <span className="review-warning-text" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#38bdf8', fontSize: '0.85rem' }}>
                <AlertTriangle size={15} /> Document is currently under review. Editing is locked.
              </span>
            )}
          </div>
        </div>

        <div className="editor-header-actions" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate(`/versions?docId=${id}`)}
          >
            <History size={16} /> View Version History
          </button>

          {canEdit && document?.currentStatus === 'DRAFT' && (
            <button
              type="button"
              className="btn-accent"
              onClick={handleSubmitAudit}
            >
              <Send size={16} /> Submit for Quality Audit
            </button>
          )}
        </div>
      </div>

      <ErrorHandler message={error} onDismiss={() => setError(null)} />

      <div className="editor-workspace" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.75rem' }}>
        <div className="editor-main" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label htmlFor="editor-textarea" className="editor-label" style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Document Content / Draft Editor
            </label>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              {wordCount} words | {charCount} characters
            </div>
          </div>
          <textarea
            id="editor-textarea"
            className="editor-textarea"
            rows="18"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isReviewMode || !canEdit}
            placeholder="Type your document content or Markdown specifications here..."
            style={{
              width: '100%',
              padding: '1.25rem',
              backgroundColor: 'var(--bg-input)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.95rem',
              lineHeight: 1.6,
              resize: 'vertical',
              outline: 'none'
            }}
          />
        </div>

        <div className="editor-sidebar">
          {canEdit ? (
            <div className="commit-panel content-card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                <Save size={18} color="#818cf8" />
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Commit Version</h3>
              </div>
              <p className="commit-instructions" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Save an immutable version snapshot with a concise commit description.
              </p>

              <form onSubmit={handleCommit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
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
                  <Save size={16} />
                  {saving ? 'Saving Version...' : 'Save New Version'}
                </button>
              </form>
            </div>
          ) : (
            <div className="commit-panel content-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text-primary)' }}>Read-Only View</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Only Content Creators or Project Directors can edit content and commit new versions.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentEditor;