import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchDocuments } from "../../store/slices/documentSlice";
import SearchFilterBar from "../common/SearchFilterBar";
import EmptyState from "../common/EmptyState";
import documentService from "../../services/documentService";

const DocumentList = () => {
  const dispatch = useDispatch();

  const { documents, loading } = useSelector((state) => state.documents);
  const { role, token } = useSelector((state) => state.auth);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  useEffect(() => {
    dispatch(fetchDocuments());

    documentService.getAll(undefined, token).catch(() => {});
  }, [dispatch, token]);

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      const matchesSearch = (document.title || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === "ALL" || document.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [documents, searchTerm, filterStatus]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>

        <p className="mt-3">Loading documents...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary">Documents</h2>

          <p className="text-muted mb-0">
            Manage secure documents inside DraftDash.
          </p>
        </div>

        {role !== "GUEST_OBSERVER" && role !== "GUEST" && (
          <Link
            to="/documents/new"
            className="btn btn-primary"
            id="new-document-button"
          >
            New Document
          </Link>
        )}
      </div>

      <SearchFilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filterValue={filterStatus}
        onFilterChange={setFilterStatus}
        placeholder="Search by document title"
      />

      {filteredDocuments.length === 0 ? (
        <EmptyState
          title="No documents found"
          description="Create your first document or modify your search."
        />
      ) : (
        <div className="row g-4">
          {filteredDocuments.map((document) => (
            <div className="col-md-6 col-lg-4" key={document.id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="fw-bold">{document.title}</h5>

                    <span
                      className={`badge ${
                        document.status === "APPROVED"
                          ? "bg-success"
                          : document.status === "IN_REVIEW"
                          ? "bg-warning text-dark"
                          : document.status === "REJECTED"
                          ? "bg-danger"
                          : "bg-secondary"
                      }`}
                    >
                      {document.status}
                    </span>
                  </div>

                  <p className="text-muted">
                    {document.description || "No description available."}
                  </p>

                  <div className="small text-secondary mb-3">
                    <div>Workspace: {document.workspaceName}</div>

                    <div>Version: {document.version || "1.0"}</div>

                    <div>Author: {document.authorName}</div>
                  </div>

                  <div className="d-grid gap-2">
                    <Link
                      to={`/documents/${document.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      View Document
                    </Link>

                    {role !== "GUEST_OBSERVER" && role !== "GUEST" && (
                      <Link
                        to={`/documents/${document.id}/edit`}
                        className="btn btn-outline-secondary btn-sm"
                      >
                        Edit Document
                      </Link>
                    )}
                  </div>
                </div>

                <div className="card-footer bg-white border-0">
                  <small className="text-muted">
                    Last Updated: {document.updatedAt}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DocumentList;