import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecentActivity } from "../../store/slices/auditSlice";
import SearchFilterBar from "../common/SearchFilterBar";
import EmptyState from "../common/EmptyState";

const AuditLogList = () => {
  const dispatch = useDispatch();

  const { recentActivity, loading, error } = useSelector(
    (state) => state.audit
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [filterAction, setFilterAction] = useState("ALL");

  useEffect(() => {
    dispatch(fetchRecentActivity());
  }, [dispatch]);

  const filteredLogs = useMemo(() => {
    return recentActivity.filter((log) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (log.username || "").toLowerCase().includes(search) ||
        (log.documentTitle || "").toLowerCase().includes(search) ||
        (log.workspaceName || "").toLowerCase().includes(search) ||
        (log.description || "").toLowerCase().includes(search);

      const matchesAction =
        filterAction === "ALL" || log.action === filterAction;

      return matchesSearch && matchesAction;
    });
  }, [recentActivity, searchTerm, filterAction]);

  const activityOptions = [
    "ALL",
    "LOGIN",
    "LOGOUT",
    "CREATE_DOCUMENT",
    "UPDATE_DOCUMENT",
    "DELETE_DOCUMENT",
    "CREATE_WORKSPACE",
    "UPDATE_WORKSPACE",
    "ARCHIVE_WORKSPACE",
    "SUBMIT_REVIEW",
    "APPROVE_REVIEW",
    "REJECT_REVIEW",
    "RESTORE_VERSION"
  ];

  const badgeColor = (action) => {
    switch (action) {
      case "LOGIN":
        return "success";
      case "LOGOUT":
        return "secondary";
      case "CREATE_DOCUMENT":
      case "CREATE_WORKSPACE":
        return "primary";
      case "UPDATE_DOCUMENT":
      case "UPDATE_WORKSPACE":
        return "info";
      case "DELETE_DOCUMENT":
      case "ARCHIVE_WORKSPACE":
        return "danger";
      case "SUBMIT_REVIEW":
        return "warning";
      case "APPROVE_REVIEW":
        return "success";
      case "REJECT_REVIEW":
        return "danger";
      case "RESTORE_VERSION":
        return "dark";
      default:
        return "secondary";
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading audit logs...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-bold text-primary">Audit Logs</h2>
        <p className="text-muted">
          Complete activity history across DraftDash workspaces and documents.
        </p>
      </div>

      {error && (
        <div className="alert alert-danger mb-3">
          {error}
        </div>
      )}

      <div className="row g-3 mb-4">
        <div className="col-md-8">
          <SearchFilterBar
            searchValue={searchTerm}
            onSearchChange={setSearchTerm}
            filterValue={filterAction}
            onFilterChange={setFilterAction}
            placeholder="Search user, document or workspace"
            showStatusFilter={false}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={filterAction}
            onChange={(e) => setFilterAction(e.target.value)}
          >
            {activityOptions.map((option) => (
              <option key={option} value={option}>
                {option === "ALL" ? "All Activities" : option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <EmptyState
          title="No audit records found"
          description="There are no audit logs matching your search."
        />
      ) : (
        <div className="card shadow-sm border-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>User</th>
                  <th>Activity</th>
                  <th>Document</th>
                  <th>Workspace</th>
                  <th>Date & Time</th>
                </tr>
              </thead>

              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td>
                      <div className="fw-semibold">
                        {log.username || "Unknown User"}
                      </div>

                      <small className="text-muted">
                        {log.userRole || "User"}
                      </small>
                    </td>

                    <td>
                      <span className={`badge bg-${badgeColor(log.action)}`}>
                        {log.action}
                      </span>

                      <div className="small mt-1 text-muted">
                        {log.description}
                      </div>
                    </td>

                    <td>{log.documentTitle || "-"}</td>

                    <td>{log.workspaceName || "-"}</td>

                    <td>{log.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card-footer bg-white">
            <small className="text-muted">
              Total Records: {filteredLogs.length}
            </small>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditLogList;