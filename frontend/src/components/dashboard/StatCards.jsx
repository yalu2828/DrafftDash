import React from "react";
import { useSelector } from "react-redux";

const StatCards = () => {
  const { workspaces } = useSelector((state) => state.workspaces);
  const { documents } = useSelector((state) => state.documents);
  const { pendingReviews } = useSelector((state) => state.reviews);

  const approvedDocuments = documents.filter(
    (document) => document.status === "APPROVED"
  ).length;

  const cards = [
    {
      title: "Total Workspaces",
      value: workspaces.length,
      color: "primary"
    },
    {
      title: "Total Documents",
      value: documents.length,
      color: "success"
    },
    {
      title: "Pending Reviews",
      value: pendingReviews.length,
      color: "warning"
    },
    {
      title: "Approved Documents",
      value: approvedDocuments,
      color: "info"
    }
  ];

  return (
    <div className="row g-4 mb-4">
      {cards.map((card) => (
        <div className="col-md-6 col-lg-3" key={card.title}>
          <div className={`card border-0 shadow-sm bg-${card.color} text-white`}>
            <div className="card-body text-center">
              <h6 className="text-uppercase fw-semibold">{card.title}</h6>
              <h2 className="fw-bold mb-0">{card.value}</h2>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatCards;