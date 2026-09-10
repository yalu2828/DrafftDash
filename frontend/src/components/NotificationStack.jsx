import React, { useState, useEffect } from 'react';

let addNotificationGlobal = null;

export const showNotification = (message, type = 'success') => {
  if (addNotificationGlobal) {
    addNotificationGlobal(message, type);
  }
};

export default function NotificationStack() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    addNotificationGlobal = (message, type) => {
      const id = Date.now() + Math.random();
      setNotifications((prev) => [...prev, { id, message, type }]);

      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, 4000);
    };

    return () => {
      addNotificationGlobal = null;
    };
  }, []);

  const dismiss = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  if (!notifications.length) {
    return <div className="notification-stack" style={{ display: 'none' }} />;
  }

  return (
    <div className="notification-stack" style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 9999 }}>
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`toast-alert toast-${n.type}`}
          style={{
            background: n.type === 'error' ? '#ef4444' : '#10b981',
            color: '#fff',
            padding: '12px 18px',
            borderRadius: '8px',
            marginBottom: '10px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minWidth: '280px',
          }}
        >
          <span>{n.message}</span>
          <button
            className="notification-close"
            aria-label="Close notification"
            onClick={() => dismiss(n.id)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              marginLeft: '12px',
              fontSize: '16px',
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}