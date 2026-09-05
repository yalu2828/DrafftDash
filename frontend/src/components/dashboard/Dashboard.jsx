import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

import StatCards from "./StatCards";
import StatusDistributionBar from "./StatusDistributionBar";
import RecentActivity from "./RecentActivity";

import { fetchWorkspaces } from "../../store/slices/workspaceSlice";
import { fetchDocuments } from "../../store/slices/documentSlice";
import { fetchPendingReviews } from "../../store/slices/reviewSlice";
import { fetchRecentActivity } from "../../store/slices/auditSlice";

function Dashboard() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchWorkspaces());
    dispatch(fetchDocuments());
    dispatch(fetchPendingReviews());
    dispatch(fetchRecentActivity());
  }, [dispatch]);

  return (
    <div className="container mt-4">
      <h1 className="fw-bold text-primary mb-3">Dashboard</h1>

      <p className="text-muted mb-4">
        Welcome to the DraftDash Secure Document Review Workflow System.
      </p>

      <StatCards />

      <div className="row mt-4">
        <div className="col-lg-7 mb-4">
          <StatusDistributionBar />
        </div>

        <div className="col-lg-5 mb-4">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;