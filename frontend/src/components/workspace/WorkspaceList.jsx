import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchWorkspaces } from "../../store/slices/workspaceSlice";
import SearchFilterBar from "../common/SearchFilterBar";
import EmptyState from "../common/EmptyState";

const WorkspaceList = () => {
  const dispatch = useDispatch();

  const { workspaces, loading } = useSelector((state) => state.workspaces);
  const { role } = useSelector((state) => state.auth);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  useEffect(() => {
    dispatch(fetchWorkspaces());
  }, [dispatch]);

  const filteredWorkspaces = useMemo(() => {
    return workspaces.filter((workspace) => {
      const matchesSearch = workspace.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === "ALL" || workspace.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [workspaces, searchTerm, filterStatus]);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary">Workspaces</h2>
          <p className="text-muted mb-0">
            Manage all collaborative workspaces in DraftDash.
          </p>
        </div>

        {role === "PROJECT_DIRECTOR" && (
          <Link
            to="/workspaces/new"
            className="btn btn-primary"
            id="create-workspace-btn"
          >
            Create Workspace
          </Link>
        )}
      </div>

      <SearchFilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filterValue={filterStatus}
        onFilterChange={setFilterStatus}
        placeholder="Search workspace"
      />

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3">Loading workspaces...</p>
        </div>
      ) : filteredWorkspaces.length === 0 ? (
        <EmptyState
          title="No workspaces found"
          description="Create a workspace to start collaborating."
        />
      ) : (
        <div className="row g-4">
          {filteredWorkspaces.map((workspace) => (
            <div className="col-md-6 col-lg-4" key={workspace.id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="fw-bold">{workspace.name}</h5>

                    <span
                      className={`badge ${
                        workspace.status === "ACTIVE"
                          ? "bg-success"
                          : workspace.status === "ARCHIVED"
                          ? "bg-secondary"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {workspace.status}
                    </span>
                  </div>

                  <p className="text-muted">
                    {workspace.description || "No description available."}
                  </p>

                  <div className="small text-secondary mb-3">
                    <div>
                      Members: {workspace.memberCount || 0}
                    </div>

                    <div>
                      Documents: {workspace.documentCount || 0}
                    </div>

                    <div>
                      Created By: {workspace.createdBy || "Unknown"}
                    </div>
                  </div>

                  <Link
                    to={`/workspaces/${workspace.id}`}
                    className="btn btn-outline-primary w-100"
                  >
                    View Workspace
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkspaceList;