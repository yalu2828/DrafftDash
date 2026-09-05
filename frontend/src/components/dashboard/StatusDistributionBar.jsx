import React from "react";
import { useSelector } from "react-redux";

const StatusDistributionBar = () => {
  const { documents } = useSelector((state) => state.documents);

  const total = documents.length;

  const draft = documents.filter((doc) => doc.status === "DRAFT").length;
  const review = documents.filter((doc) => doc.status === "IN_REVIEW").length;
  const approved = documents.filter((doc) => doc.status === "APPROVED").length;
  const rejected = documents.filter((doc) => doc.status === "REJECTED").length;

  const percentage = (count) => {
    if (total === 0) return 0;
    return Math.round((count / total) * 100);
  };

  const statusData = [
    {
      label: "Draft",
      count: draft,
      percent: percentage(draft),
      color: "secondary"
    },
    {
      label: "In Review",
      count: review,
      percent: percentage(review),
      color: "warning"
    },
    {
      label: "Approved",
      count: approved,
      percent: percentage(approved),
      color: "success"
    },
    {
      label: "Rejected",
      count: rejected,
      percent: percentage(rejected),
      color: "danger"
    }
  ];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white">
        <h5 className="mb-0 fw-bold">Document Status Distribution</h5>
      </div>

      <div className="card-body">
        {statusData.map((status) => (
          <div key={status.label} className="mb-4">
            <div className="d-flex justify-content-between mb-2">
              <span className="fw-medium">{status.label}</span>

              <span>
                {status.count} ({status.percent}%)
              </span>
            </div>

            <div className="progress" style={{ height: "10px" }}>
              <div
                className={`progress-bar bg-${status.color}`}
                role="progressbar"
                style={{ width: `${status.percent}%` }}
                aria-valuenow={status.percent}
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>
          </div>
        ))}

        {total === 0 && (
          <p className="text-center text-muted mb-0">
            No document statistics available.
          </p>
        )}
      </div>
    </div>
  );
};

export default StatusDistributionBar;