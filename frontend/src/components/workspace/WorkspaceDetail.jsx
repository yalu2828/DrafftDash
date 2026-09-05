import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import CapacityBar from "../common/CapacityBar";
import EmptyState from "../common/EmptyState";
import {
  fetchWorkspaceById,
  fetchWorkspaceSummary,
  archiveWorkspace
} from "../../store/slices/workspaceSlice";

const WorkspaceDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedWorkspace, summary, loading } = useSelector(
    (state) => state.workspaces
  );

  const { role } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchWorkspaceById(id));
    dispatch(fetchWorkspaceSummary(id));
  }, [dispatch, id]);

  const handleArchive = () => {
    dispatch(archiveWorkspace(id));
    navigate("/workspaces");
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading workspace...</p>
      </div>
    );
  }

  if (!selectedWorkspace) {
    return (
      <div className="container py-5">
        <EmptyState
          title="Workspace not found"
          description="The requested workspace does not exist."
        />
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h2 className="fw-bold text-primary">{selectedWorkspace.name}</h2>

          <p className="text-muted mb-2">
            {selectedWorkspace.description || "No description available."}
          </p>

          <span
            className={`badge ${
              selectedWorkspace.status === "ACTIVE"
                ? "bg-success"
                : "bg-secondary"
            }`}
          >
            {selectedWorkspace.status}
          </span>
        </div>

        {role === "PROJECT_DIRECTOR" && (
          <button
            className="btn btn-outline-danger"
            onClick={handleArchive}
          >
            Archive Workspace
          </button>
        )}
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h3 className="text-primary fw-bold">
                {summary?.memberCount ?? 0}
              </h3>
              <p className="text-muted mb-0">Members</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h3 className="text-success fw-bold">
                {summary?.documentCount ?? 0}
              </h3>
              <p className="text-muted mb-0">Documents</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h3 className="text-warning fw-bold">
                {summary?.pendingReviewCount ?? 0}
              </h3>
              <p className="text-muted mb-0">Pending Reviews</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h3 className="text-info fw-bold">
                {summary?.approvedCount ?? 0}
              </h3>
              <p className="text-muted mb-0">Approved</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <CapacityBar
          title="Workspace Capacity"
          used={summary?.memberCount ?? 0}
          total={summary?.memberLimit ?? selectedWorkspace.capacity ?? 0}
          color="primary"
        />
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-bold">Workspace Members</h5>

          {role === "PROJECT_DIRECTOR" && (
            <button className="btn btn-primary btn-sm">
              Invite Member
            </button>
          )}
        </div>

        <div className="card-body">
          {selectedWorkspace.members &&
          selectedWorkspace.members.length > 0 ? (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Role</th>
                  </tr>
                </thead>

                <tbody>
                  {selectedWorkspace.members.map((member) => (
                    <tr key={member.id}>
                      <td>{member.fullName}</td>
                      <td>{member.username}</td>
                      <td>
                        <span className="badge bg-primary">
                          {member.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState
              title="No members available"
              description="Invite users to collaborate in this workspace."
            />
          )}
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-white">
          <h5 className="mb-0 fw-bold">Workspace Information</h5>
        </div>

        <div className="card-body">
          <div className="row gy-3">
            <div className="col-md-6">
              <strong>Workspace Name</strong>
              <p>{selectedWorkspace.name}</p>
            </div>

            <div className="col-md-6">
              <strong>Status</strong>
              <p>{selectedWorkspace.status}</p>
            </div>

            <div className="col-md-6">
              <strong>Created By</strong>
              <p>{selectedWorkspace.createdBy || "Unknown"}</p>
            </div>

            <div className="col-md-6">
              <strong>Member Capacity</strong>
              <p>{selectedWorkspace.capacity}</p>
            </div>

            <div className="col-12">
              <strong>Description</strong>
              <p>
                {selectedWorkspace.description ||
                  "No description provided."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkspaceDetail;