import React from "react";

const CapacityBar = ({
  title = "Workspace Capacity",
  used = 0,
  total = 0,
  color = "primary"
}) => {
  const percentage =
    total > 0 ? Math.min(Math.round((used / total) * 100), 100) : 0;

  const progressColor = {
    primary: "bg-primary",
    success: "bg-success",
    warning: "bg-warning",
    danger: "bg-danger",
    info: "bg-info"
  };

  return (
    <div className="card shadow-sm border-0 rounded-4 p-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h6 className="fw-bold mb-0">{title}</h6>
        <span className="fw-semibold">{percentage}%</span>
      </div>

      <div className="progress" style={{ height: "10px" }}>
        <div
          className={`progress-bar ${progressColor[color] || "bg-primary"}`}
          role="progressbar"
          style={{ width: `${percentage}%` }}
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
        />
      </div>

      <div className="d-flex justify-content-between mt-2 text-muted small">
        <span>{used} Used</span>
        <span>{total} Total</span>
      </div>
    </div>
  );
};

export default CapacityBar;