import React from "react";

const EmptyState = ({
  title = "No documents found",
  description = "There are no items available right now.",
  buttonText,
  onAction
}) => {
  return (
    <div className="text-center py-5">
      <div
        className="mx-auto rounded-circle bg-light d-flex align-items-center justify-content-center mb-3"
        style={{ width: "80px", height: "80px" }}
      >
        <span style={{ fontSize: "32px" }}>📄</span>
      </div>

      <h5 className="fw-bold">{title}</h5>

      <p className="text-muted mb-4">{description}</p>

      {buttonText && (
        <button className="btn btn-primary" onClick={onAction}>
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;