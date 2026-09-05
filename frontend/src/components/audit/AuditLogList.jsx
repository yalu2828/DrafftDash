import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAuditLogs } from "../../store/slices/auditSlice";
import SearchFilterBar from "../common/SearchFilterBar";
import EmptyState from "../common/EmptyState";

const AuditLogList = () => {
  const dispatch = useDispatch();

  const { auditLogs, loading } = useSelector((state) => state.audit);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterAction, setFilterAction] = useState("ALL");

  useEffect(() => {
    dispatch(fetchAuditLogs());
  }, [dispatch]);

  const filteredLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      const matchesSearch =
        (log.username || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        (log.documentTitle || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        (log.workspaceName || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesAction =
        filterAction === "ALL" || log.action === filterAction;

      return matchesSearch && matchesAction;
    });
  }, [auditLogs, searchTerm, filterAction]);

  const actionOptions = [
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
      case "APPROVE_REVIEW":
        return "success";
      case "REJECT_REVIEW":
        return "danger";
      case "SUBMIT_REVIEW":
        return "warning";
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
        <p className="text-muted mb-0">
          Complete activity history of the DraftDash system.
        </p>
      </div>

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
            {actionOptions.map((action) => (
              <option key={action} value={action}>
                {action === "ALL" ? "All Activities" : action}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <EmptyState
          title="No audit records found"
          description="No activities match your current search or filter."
        />
      ) : (
        <div className="card border-0 shadow-sm">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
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
                      <div className="fw-semibold">{log.username}</div>
                      <small className="text-muted">{log.userRole}</small>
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
        </div>
      )}
    </div>
  );
};

export default AuditLogList;