import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fetchDocuments } from "../../store/slices/documentSlice";

function DocumentList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const workspaceId = searchParams.get("workspaceId") || "";
  const documents = useSelector((state) => state.documents.documents || []);
  const loading = useSelector((state) => state.documents.loading);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    dispatch(fetchDocuments(workspaceId));
  }, [dispatch, workspaceId]);

  const filteredDocuments = documents.filter((doc) => {
    const title = (doc.title || "").toLowerCase();
    const status = doc.status || "";

    const matchesSearch = title.includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "ALL" || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Documents</h2>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/documents/new")}
        >
          + New Document
        </button>
      </div>

      <div className="row mb-3">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="DRAFT">Draft</option>
            <option value="IN_REVIEW">In Review</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center">Loading documents...</div>
      ) : filteredDocuments.length === 0 ? (
        <div className="alert alert-secondary">
          No documents available.
        </div>
      ) : (
        <table className="table table-bordered table-hover">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Workspace</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredDocuments.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.title}</td>
                <td>{doc.status}</td>
                <td>{doc.workspaceName}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => navigate(`/documents/${doc.id}/edit`)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() =>
                      navigate(`/documents/${doc.id}/versions`)
                    }
                  >
                    History
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DocumentList;