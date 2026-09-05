import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeNotification } from "../store/slices/uiSlice";

function NotificationStack() {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.ui.notifications);

  useEffect(() => {
    const timers = notifications.map((notification) =>
      setTimeout(() => {
        dispatch(removeNotification(notification.id));
      }, 3000)
    );

    return () => timers.forEach(clearTimeout);
  }, [notifications, dispatch]);

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        width: 380,
        pointerEvents: "none",
      }}
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`alert alert-${notification.type} alert-dismissible fade show shadow mb-3`}
          style={{ pointerEvents: "auto" }}
        >
          {notification.message}

          <button
            type="button"
            className="btn-close"
            onClick={() => dispatch(removeNotification(notification.id))}
          />
        </div>
      ))}
    </div>
  );
}

export default NotificationStack;