import React, { useEffect, useState } from "react";

function NotificationStack() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const handleNotification = (event) => {
      const notification = {
        id: Date.now(),
        type: event.detail?.type || "success",
        message: event.detail?.message || "",
      };

      setNotifications((prev) => [...prev, notification]);

      setTimeout(() => {
        setNotifications((prev) =>
          prev.filter((item) => item.id !== notification.id)
        );
      }, 3000);
    };

    window.addEventListener("draftdash-notification", handleNotification);

    return () => {
      window.removeEventListener(
        "draftdash-notification",
        handleNotification
      );
    };
  }, []);

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div
      className="position-fixed top-0 end-0 p-3"
      style={{ zIndex: 1080, width: "360px" }}
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`alert alert-${notification.type} alert-dismissible fade show shadow mb-2`}
          role="alert"
        >
          {notification.message}
          <button
            type="button"
            className="btn-close"
            onClick={() => removeNotification(notification.id)}
          ></button>
        </div>
      ))}
    </div>
  );
}

export default NotificationStack;