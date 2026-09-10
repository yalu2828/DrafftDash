// import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { saveVersion } from '../../store/slices/versionSlice';
// import { showNotification } from '../NotificationStack';

// const VersionForm = ({ docId, onClose, onSaved }) => {
//   const dispatch = useDispatch();
//   const [content, setContent] = useState('');
//   const [commitMessage, setCommitMessage] = useState('');
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!content.trim()) {
//       setError('Document content cannot be empty.');
//       return;
//     }
//     if (!commitMessage.trim()) {
//       setError('Commit message is required.');
//       return;
//     }

//     setSaving(true);
//     setError('');

//     try {
//       const res = await dispatch(
//         saveVersion({
//           documentId: Number(docId),
//           contentDelta: content,
//           commitMessage: commitMessage.trim()
//         })
//       ).unwrap();

//       const versionNum = res?.versionNumber || 'new';
//       showNotification(`Version ${versionNum} created successfully.`, 'success');
//       if (onSaved) onSaved();
//       if (onClose) onClose();
//     } catch (err) {
//       setError(err?.message || 'Failed to save version');
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div className="modal-overlay" role="dialog" aria-modal="true">
//       <div className="modal-content">
//         <div className="modal-header">
//           <h2 className="modal-title">Save New Version</h2>
//           <button
//             type="button"
//             className="modal-close-btn"
//             aria-label="Close"
//             onClick={onClose}
//           >
//             ×
//           </button>
//         </div>

//         {error && (
//           <div className="form-error-banner" role="alert">
//             <span>⚠️ {error}</span>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="modal-form">
//           <div className="form-group">
//             <label htmlFor="version-content">Document Draft Content</label>
//             <textarea
//               id="version-content"
//               className="form-input"
//               rows="8"
//               value={content}
//               onChange={(e) => setContent(e.target.value)}
//               placeholder="Paste or write the updated document text here..."
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="version-commit">Commit Message (max 500 chars)</label>
//             <input
//               id="version-commit"
//               type="text"
//               className="form-input"
//               maxLength={500}
//               value={commitMessage}
//               onChange={(e) => setCommitMessage(e.target.value)}
//               placeholder="Brief summary of changes made in this version..."
//               required
//             />
//           </div>

//           <div className="modal-footer">
//             <button
//               type="button"
//               className="btn-secondary"
//               onClick={onClose}
//             >
//               Cancel
//             </button>
//             <button
//               id="version-submit"
//               type="submit"
//               className="btn-primary"
//               disabled={saving}
//             >
//               {saving ? 'Saving...' : 'Save Version'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default VersionForm;

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { saveVersion } from '../../store/slices/versionSlice';
import { showNotification } from '../NotificationStack';

const VersionForm = ({ docId, onClose, onSaved }) => {
  const dispatch = useDispatch();
  const [content, setContent] = useState('');
  const [commitMessage, setCommitMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      setError('Document content cannot be empty.');
      return;
    }
    if (!commitMessage.trim()) {
      setError('Commit message is required.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const res = await dispatch(
        saveVersion({
          documentId: Number(docId),
          contentDelta: content,
          commitMessage: commitMessage.trim()
        })
      ).unwrap();

      const versionNum = res?.versionNumber || 'new';
      showNotification(`Version ${versionNum} created successfully.`, 'success');
      if (onSaved) onSaved();
      if (onClose) onClose();
    } catch (err) {
      setError(err?.message || 'Failed to save version');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">Save New Version</h2>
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
            <label htmlFor="version-content">Document Draft Content</label>
            <textarea
              id="version-content"
              className="form-input"
              rows="8"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste or write the updated document text here..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="version-commit">Commit Message (max 500 chars)</label>
            <input
              id="version-commit"
              type="text"
              className="form-input"
              maxLength={500}
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              placeholder="Brief summary of changes made in this version..."
              required
            />
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              id="version-submit"
              type="submit"
              className="btn-primary"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Version'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VersionForm;