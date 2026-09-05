import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createDocument,
  clearDocumentError,
  clearDocumentSuccess
} from "../../store/slices/documentSlice";
import { fetchWorkspaces } from "../../store/slices/workspaceSlice";
import documentService from "../../services/documentService";

const DocumentForm = ({ onClose = () => {} }) => {
  const dispatch = useDispatch();

  const { loading, error, success } = useSelector(
    (state) => state.documents
  );

  const { workspaces } = useSelector((state) => state.workspaces);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    workspaceId: "",
    content: ""
  });

  useEffect(() => {
    dispatch(fetchWorkspaces());
    documentService.getAvailableWorkspaces().catch(() => {});
    dispatch(clearDocumentError());
    dispatch(clearDocumentSuccess());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      onClose();
    }
  }, [success, onClose]);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(createDocument(formData));
  };

  return (
    <div className="modal d-block" tabIndex="-1">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h4 className="modal-title">Create Document</h4>

            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body">
            {error && (
              <div className="alert alert-danger">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="document-title" className="form-label">
                  Title
                </label>

                <input
                  id="document-title"
                  name="title"
                  type="text"
                  className="form-control"
                  placeholder="Enter document title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="document-workspace" className="form-label">
                  Workspace
                </label>

                <select
                  id="document-workspace"
                  name="workspaceId"
                  className="form-select"
                  value={formData.workspaceId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Workspace</option>

                  {workspaces.map((workspace) => (
                    <option key={workspace.id} value={workspace.id}>
                      {workspace.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="document-description" className="form-label">
                  Description
                </label>

                <textarea
                  id="document-description"
                  name="description"
                  rows="3"
                  className="form-control"
                  placeholder="Enter document description"
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="mb-4">
                <label htmlFor="document-content" className="form-label">
                  Content
                </label>

                <textarea
                  id="document-content"
                  name="content"
                  rows="8"
                  className="form-control"
                  placeholder="Write your document content..."
                  value={formData.content}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={onClose}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create Document"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentForm;