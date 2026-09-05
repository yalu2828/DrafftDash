import React, { useEffect, useState } from "react";

function NotificationStack() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const handler = (event) => {
      const notification = {
        id: Date.now(),
        type: event.detail.type,
        message: event.detail.message,
      };

      setNotifications((prev) => [...prev, notification]);

      setTimeout(() => {
        setNotifications((prev) =>
          prev.filter((item) => item.id !== notification.id)
        );
      }, 3000);
    };

    window.addEventListener("draftdash-notification", handler);

    return () =>
      window.removeEventListener(
        "draftdash-notification",
        handler
      );
  }, []);

  return (
    <div
      className="position-fixed top-0 end-0 p-3"
      style={{ zIndex: 1080 }}
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`alert alert-${notification.type} alert-dismissible fade show`}
        >
          {notification.message}

          <button
            className="btn-close"
            onClick={() =>
              setNotifications((prev) =>
                prev.filter((item) => item.id !== notification.id)
              )
            }
          />
        </div>
      ))}
    </div>
  );
}

export default NotificationStack;