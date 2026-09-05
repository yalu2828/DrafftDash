import React from "react";

const ErrorHandler = ({
  message,
  type = "danger",
  onDismiss
}) => {
  if (!message) return null;

  const alertClass = {
    success: "alert-success",
    danger: "alert-danger",
    warning: "alert-warning",
    info: "alert-info"
  };

  return (
    <div
      className={`alert ${alertClass[type] || "alert-danger"} d-flex justify-content-between align-items-center`}
      role="alert"
    >
      <span>{message}</span>

      <button
        type="button"
        aria-label="Close"
        className="btn-close"
        onClick={onDismiss}
      />
    </div>
  );
};

export default ErrorHandler;