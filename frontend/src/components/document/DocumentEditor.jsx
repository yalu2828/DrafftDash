import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchDocumentById,
  updateDocument,
  submitDocument,
  clearDocumentError,
  clearDocumentSuccess
} from "../../store/slices/documentSlice";

const DocumentEditor = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedDocument, loading, success, error } = useSelector(
    (state) => state.documents
  );

  const { role } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: ""
  });

  useEffect(() => {
    dispatch(fetchDocumentById(id));
    dispatch(clearDocumentError());
    dispatch(clearDocumentSuccess());
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedDocument) {
      setFormData({
        title: selectedDocument.title || "",
        description: selectedDocument.description || "",
        content: selectedDocument.content || ""
      });
    }
  }, [selectedDocument]);

  useEffect(() => {
    if (success) {
      navigate(`/documents/${id}`);
    }
  }, [success, navigate, id]);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleSaveDraft = (event) => {
    event.preventDefault();

    dispatch(
      updateDocument({
        id,
        documentData: {
          ...formData,
          status: "DRAFT"
        }
      })
    );
  };

  const handleSubmitReview = () => {
    dispatch(submitDocument(id));
  };

  if (loading && !selectedDocument) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading document...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Document Editor</h4>
        </div>

        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <form>
            <div className="mb-3">
              <label htmlFor="editor-title" className="form-label">
                Title
              </label>

              <input
                id="editor-title"
                name="title"
                type="text"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="editor-description" className="form-label">
                Description
              </label>

              <textarea
                id="editor-description"
                name="description"
                rows="3"
                className="form-control"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="editor-content" className="form-label">
                Document Content
              </label>

              <textarea
                id="editor-content"
                name="content"
                rows="15"
                className="form-control"
                value={formData.content}
                onChange={handleChange}
              />
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                className="btn btn-primary"
                disabled={loading}
                onClick={handleSaveDraft}
              >
                {loading ? "Saving..." : "Save Draft"}
              </button>

              {role !== "GUEST_OBSERVER" && role !== "GUEST" && (
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={handleSubmitReview}
                >
                  Submit for Review
                </button>
              )}

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate(`/documents/${id}`)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <div className="card-footer bg-white d-flex justify-content-between">
          <small className="text-muted">
            Status: {selectedDocument?.status || "DRAFT"}
          </small>

          <small className="text-muted">
            Version: {selectedDocument?.version || "1.0"}
          </small>
        </div>
      </div>
    </div>
  );
};

export default DocumentEditor;