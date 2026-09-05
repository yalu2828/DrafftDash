import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../layout/Navbar";
import NotificationStack from "../NotificationStack";
import StatCards from "./StatCards";
import RecentActivity from "./RecentActivity";
import StatusDistributionBar from "./StatusDistributionBar";
import { fetchWorkspaces } from "../../store/slices/workspaceSlice";
import { fetchDocuments } from "../../store/slices/documentSlice";
import { fetchPendingReviews } from "../../store/slices/reviewSlice";

const Dashboard = () => {
  const dispatch = useDispatch();

  const { workspaces } = useSelector((state) => state.workspaces);
  const { documents } = useSelector((state) => state.documents);
  const { pendingReviews } = useSelector((state) => state.reviews);

  useEffect(() => {
    dispatch(fetchWorkspaces());
    dispatch(fetchDocuments());
    dispatch(fetchPendingReviews());
  }, [dispatch]);

  return (
    <>
      <Navbar />
      <NotificationStack />

      <div className="container py-4">
        <div className="mb-4">
          <h2 className="fw-bold text-primary">Dashboard</h2>
          <p className="text-muted mb-0">
            Welcome to the DraftDash Secure Document Review Workflow System.
          </p>
        </div>

        <StatCards />

        <div className="row g-4 mb-4">
          <div className="col-lg-7">
            <StatusDistributionBar />
          </div>

          <div className="col-lg-5">
            <RecentActivity />
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white">
            <h5 className="mb-0 fw-bold">Quick Overview</h5>
          </div>

          <div className="card-body">
            <div className="row text-center">
              <div className="col-md-4 mb-3">
                <h3 className="text-primary fw-bold">{workspaces.length}</h3>
                <p className="text-muted mb-0">Active Workspaces</p>
              </div>

              <div className="col-md-4 mb-3">
                <h3 className="text-success fw-bold">{documents.length}</h3>
                <p className="text-muted mb-0">Documents</p>
              </div>

              <div className="col-md-4 mb-3">
                <h3 className="text-warning fw-bold">
                  {pendingReviews.length}
                </h3>
                <p className="text-muted mb-0">Pending Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;