// import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { createWorkspace } from '../../store/slices/workspaceSlice';
// import { showNotification } from '../NotificationStack';

// const WorkspaceForm = ({ onClose, onCreated }) => {
//   const dispatch = useDispatch();
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [capacity, setCapacity] = useState(10);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!name.trim()) {
//       setError('Workspace name is required.');
//       return;
//     }
//     const cap = Number(capacity);
//     if (isNaN(cap) || cap < 1 || cap > 100) {
//       setError('Capacity limit must be between 1 and 100.');
//       return;
//     }

//     setSubmitting(true);
//     setError('');

//     try {
//       await dispatch(
//         createWorkspace({
//           name: name.trim(),
//           description: description.trim(),
//           capacityLimit: cap
//         })
//       ).unwrap();

//       showNotification('Workspace created successfully.', 'success');
//       if (onCreated) onCreated();
//       if (onClose) onClose();
//     } catch (err) {
//       setError(err?.message || 'Failed to create workspace.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="modal-overlay" role="dialog" aria-modal="true">
//       <div className="modal-content">
//         <div className="modal-header">
//           <h2 className="modal-title">New Workspace</h2>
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
//             <label htmlFor="ws-name">Workspace Name</label>
//             <input
//               id="ws-name"
//               type="text"
//               className="form-input"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="e.g. Platform Operations"
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="ws-description">Description</label>
//             <textarea
//               id="ws-description"
//               className="form-input"
//               rows="3"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Brief description of the workspace's scope..."
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="ws-capacity">Capacity Limit (1 - 100)</label>
//             <input
//               id="ws-capacity"
//               type="number"
//               min="1"
//               max="100"
//               className="form-input"
//               value={capacity}
//               onChange={(e) => setCapacity(e.target.value)}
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
//               id="ws-submit"
//               type="submit"
//               className="btn-primary"
//               disabled={submitting}
//             >
//               {submitting ? 'Creating...' : 'Create Workspace'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default WorkspaceForm;

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createWorkspace } from '../../store/slices/workspaceSlice';
import { showNotification } from '../NotificationStack';

const WorkspaceForm = ({ onClose, onCreated }) => {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [capacity, setCapacity] = useState(10);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Workspace name is required.');
      return;
    }
    const cap = Number(capacity);
    if (isNaN(cap) || cap < 1 || cap > 100) {
      setError('Capacity limit must be between 1 and 100.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await dispatch(
        createWorkspace({
          name: name.trim(),
          description: description.trim(),
          capacityLimit: cap
        })
      ).unwrap();

      showNotification('Workspace created successfully.', 'success');
      if (onCreated) onCreated();
      if (onClose) onClose();
    } catch (err) {
      setError(err?.message || 'Failed to create workspace.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">New Workspace</h2>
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
            <label htmlFor="ws-name">Workspace Name</label>
            <input
              id="ws-name"
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Platform Operations"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="ws-description">Description</label>
            <textarea
              id="ws-description"
              className="form-input"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of the workspace's scope..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="ws-capacity">Capacity Limit (1 - 100)</label>
            <input
              id="ws-capacity"
              type="number"
              min="1"
              max="100"
              className="form-input"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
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
              id="ws-submit"
              type="submit"
              className="btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Creating...' : 'Create Workspace'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WorkspaceForm;