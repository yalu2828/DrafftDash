import React, { useState, useEffect } from 'react';

let addNotificationFn = null;

export const showNotification = (message, type = 'success') => {
  if (addNotificationFn) {
    addNotificationFn(message, type);
  }
};

const NotificationStack = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    addNotificationFn = (message, type) => {
      const id = Date.now() + Math.random();
      setNotifications((prev) => [...prev, { id, message, type }]);

      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, 4000);
    };

    return () => {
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
