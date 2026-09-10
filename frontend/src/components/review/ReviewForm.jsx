// import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { submitReviewDecision } from '../../store/slices/reviewSlice';
// import { showNotification } from '../NotificationStack';

// const ReviewForm = ({ reviewCycle, onClose, onDecided }) => {
//   const dispatch = useDispatch();
//   const [decision, setDecision] = useState('APPROVED'); // 'APPROVED' | 'REJECTED'
//   const [feedback, setFeedback] = useState('');
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (decision === 'REJECTED' && !feedback.trim()) {
//       setError('Feedback notes are required when rejecting a review.');
//       return;
//     }

//     setSubmitting(true);
//     setError('');

//     try {
//       await dispatch(
//         submitReviewDecision({
//           id: reviewCycle.id,
//           dto: {
//             decision,
//             feedbackNotes: feedback.trim()
//           }
//         })
//       ).unwrap();

//       showNotification(`Review marked as ${decision}.`, 'success');
//       if (onDecided) onDecided();
//       if (onClose) onClose();
//     } catch (err) {
//       setError(err?.message || 'Failed to submit review decision.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="modal-overlay" role="dialog" aria-modal="true">
//       <div className="modal-content">
//         <div className="modal-header">
//           <h2 className="modal-title">Review Decision</h2>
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

//         <div className="review-target-info">
//           <p>
//             <strong>Document:</strong> {reviewCycle?.documentTitle || `#${reviewCycle?.documentId}`}
//           </p>
//           <p>
//             <strong>Version:</strong> v{reviewCycle?.versionNumber}
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="modal-form">
//           <div className="form-group">
//             <label className="field-title">Decision</label>
//             <div className="radio-group">
//               <label className="radio-label">
//                 <input
//                   type="radio"
//                   name="review-decision"
//                   value="APPROVED"
//                   checked={decision === 'APPROVED'}
//                   onChange={() => setDecision('APPROVED')}
//                 />
//                 <span className="decision-option approve">✓ Approve</span>
//               </label>

//               <label className="radio-label">
//                 <input
//                   type="radio"
//                   name="review-decision"
//                   value="REJECTED"
//                   checked={decision === 'REJECTED'}
//                   onChange={() => setDecision('REJECTED')}
//                 />
//                 <span className="decision-option reject">✗ Reject</span>
//               </label>
//             </div>
//           </div>

//           <div className="form-group">
//             <label htmlFor="review-feedback">
//               Feedback Notes {decision === 'REJECTED' && <span className="required-star">*</span>}
//             </label>
//             <textarea
//               id="review-feedback"
//               className="form-input"
//               rows="5"
//               value={feedback}
//               onChange={(e) => setFeedback(e.target.value)}
//               placeholder={
//                 decision === 'REJECTED'
//                   ? 'Required: Explain why this version is rejected...'
//                   : 'Optional feedback or commendations...'
//               }
//               required={decision === 'REJECTED'}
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
//               id="review-submit"
//               type="submit"
//               className={`btn-primary ${decision === 'REJECTED' ? 'btn-danger' : 'btn-accent'}`}
//               disabled={submitting}
//             >
//               {submitting ? 'Submitting...' : 'Submit Decision'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ReviewForm;

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { submitReviewDecision } from '../../store/slices/reviewSlice';
import { showNotification } from '../NotificationStack';

const ReviewForm = ({ reviewCycle, onClose, onDecided }) => {
  const dispatch = useDispatch();
  const [decision, setDecision] = useState('APPROVED'); // 'APPROVED' | 'REJECTED'
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (decision === 'REJECTED' && !feedback.trim()) {
      setError('Feedback notes are required when rejecting a review.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await dispatch(
        submitReviewDecision({
          id: reviewCycle.id,
          dto: {
            decision,
            feedbackNotes: feedback.trim()
          }
        })
      ).unwrap();

      showNotification(`Review marked as ${decision}.`, 'success');
      if (onDecided) onDecided();
      if (onClose) onClose();
    } catch (err) {
      setError(err?.message || 'Failed to submit review decision.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">Review Decision</h2>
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

        <div className="review-target-info">
          <p>
            <strong>Document:</strong> {reviewCycle?.documentTitle || `#${reviewCycle?.documentId}`}
          </p>
          <p>
            <strong>Version:</strong> v{reviewCycle?.versionNumber}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label className="field-title">Decision</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="review-decision"
                  value="APPROVED"
                  checked={decision === 'APPROVED'}
                  onChange={() => setDecision('APPROVED')}
                />
                <span className="decision-option approve">✓ Approve</span>
              </label>

              <label className="radio-label">
                <input
                  type="radio"
                  name="review-decision"
                  value="REJECTED"
                  checked={decision === 'REJECTED'}
                  onChange={() => setDecision('REJECTED')}
                />
                <span className="decision-option reject">✗ Reject</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="review-feedback">
              Feedback Notes {decision === 'REJECTED' && <span className="required-star">*</span>}
            </label>
            <textarea
              id="review-feedback"
              className="form-input"
              rows="5"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder={
                decision === 'REJECTED'
                  ? 'Required: Explain why this version is rejected...'
                  : 'Optional feedback or commendations...'
              }
              required={decision === 'REJECTED'}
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
              id="review-submit"
              type="submit"
              className={`btn-primary ${decision === 'REJECTED' ? 'btn-danger' : 'btn-accent'}`}
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Decision'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewForm;