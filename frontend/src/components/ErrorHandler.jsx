// import React from 'react';

// const ErrorHandler = ({ message, onDismiss }) => {
//   if (!message) return null;

//   return (
//     <div className="error-banner" role="alert">
//       <div className="error-content">
//         <span className="error-emoji" aria-hidden="true">⚠️</span>
//         <span className="error-message">{message}</span>
//       </div>
//       {onDismiss && (
//         <button
//           type="button"
//           className="error-dismiss"
//           aria-label="Dismiss error"
//           onClick={onDismiss}
//         >
//           ×
//         </button>
//       )}
//     </div>
//   );
// };

// export default ErrorHandler;

import React from 'react';

const ErrorHandler = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="error-banner" role="alert">
      <div className="error-content">
        <span className="error-emoji" aria-hidden="true">⚠️</span>
        <span className="error-message">{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          className="error-dismiss"
          aria-label="Dismiss error"
          onClick={onDismiss}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ErrorHandler;