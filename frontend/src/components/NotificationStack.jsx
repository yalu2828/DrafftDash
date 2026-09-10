// import React, { useState, useEffect } from 'react';

// let addNotificationFn = null;
// const notificationQueue = [];

// export const showNotification = (message, type = 'success') => {
//   if (typeof window !== 'undefined') {
//     window.dispatchEvent(
//       new CustomEvent('draftdash-toast-event', {
//         detail: { message, type }
//       })
//     );
//   }
//   if (addNotificationFn) {
//     addNotificationFn(message, type);
//   } else {
//     notificationQueue.push({ message, type });
//   }
// };

// if (typeof window !== 'undefined') {
//   window.showNotification = showNotification;
// }

// const NotificationStack = () => {
//   const [notifications, setNotifications] = useState([]);

//   useEffect(() => {
//     const handleAdd = (message, type = 'success') => {
//       const id = Date.now() + Math.random();
//       setNotifications((prev) => [...prev, { id, message, type }]);

//       setTimeout(() => {
//         setNotifications((prev) => prev.filter((n) => n.id !== id));
//       }, 4500);
//     };

//     addNotificationFn = handleAdd;

//     // Flush any queued notifications
//     while (notificationQueue.length > 0) {
//       const item = notificationQueue.shift();
//       handleAdd(item.message, item.type);
//     }

//     const onCustomToast = (e) => {
//       if (e && e.detail && !addNotificationFn) {
//         handleAdd(e.detail.message, e.detail.type);
//       }
//     };

//     window.addEventListener('draftdash-toast-event', onCustomToast);

//     return () => {
//       window.removeEventListener('draftdash-toast-event', onCustomToast);
//       addNotificationFn = null;
//     };
//   }, []);

//   const dismiss = (id) => {
//     setNotifications((prev) => prev.filter((n) => n.id !== id));
//   };

//   return (
//     <div className="notification-stack">
//       {notifications.map((n) => (
//         <div key={n.id} className={`notification-toast notification-${n.type}`}>
//           <span className="notification-icon">
//             {n.type === 'success' ? '✓' : '⚠️'}
//           </span>
//           <span className="notification-message">{n.message}</span>
//           <button
//             type="button"
//             className="notification-close"
//             aria-label="Close notification"
//             onClick={() => dismiss(n.id)}
//           >
//             ×
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default NotificationStack;

import React, { useState, useEffect } from 'react';

let addNotificationFn = null;
const notificationQueue = [];

export const showNotification = (message, type = 'success') => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('draftdash-toast-event', {
        detail: { message, type }
      })
    );
  }
  if (addNotificationFn) {
    addNotificationFn(message, type);
  } else {
    notificationQueue.push({ message, type });
  }
};

if (typeof window !== 'undefined') {
  window.showNotification = showNotification;
}

const NotificationStack = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const handleAdd = (message, type = 'success') => {
      const id = Date.now() + Math.random();
      setNotifications((prev) => [...prev, { id, message, type }]);

      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, 4500);
    };

    addNotificationFn = handleAdd;

    // Flush any queued notifications
    while (notificationQueue.length > 0) {
      const item = notificationQueue.shift();
      handleAdd(item.message, item.type);
    }

    const onCustomToast = (e) => {
      if (e && e.detail && !addNotificationFn) {
        handleAdd(e.detail.message, e.detail.type);
      }
    };

    window.addEventListener('draftdash-toast-event', onCustomToast);

    return () => {
      window.removeEventListener('draftdash-toast-event', onCustomToast);
      addNotificationFn = null;
    };
  }, []);

  const dismiss = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="notification-stack">
      {notifications.map((n) => (
        <div key={n.id} className={`notification-toast notification-${n.type}`}>
          <span className="notification-icon">
            {n.type === 'success' ? '✓' : '⚠️'}
          </span>
          <span className="notification-message">{n.message}</span>
          <button
            type="button"
            className="notification-close"
            aria-label="Close notification"
            onClick={() => dismiss(n.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationStack;