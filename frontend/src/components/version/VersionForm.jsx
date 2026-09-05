import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  saveVersion,
  clearVersionError,
  clearVersionSuccess
} from "../../store/slices/versionSlice";

const VersionForm = ({ onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { documentId } = useParams();

  const { loading, success, error } = useSelector(
    (state) => state.versions
  );

  const [formData, setFormData] = useState({
    documentId: documentId || "",
    versionName: "",
    changeSummary: "",
    content: ""
  });

  useEffect(() => {
    dispatch(clearVersionError());
    dispatch(clearVersionSuccess());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      if (onClose) {
        onClose();
      } else {
        navigate(`/documents/${documentId}/versions`);
      }
    }
  }, [success, navigate, documentId, onClose]);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(saveVersion(formData));
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Create Version</h4>
            </div>

            <div className="card-body">
              {error && (
                <div className="alert alert-danger">{error}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="version-name" className="form-label">
                    Version Name
                  </label>

                  <input
                    id="version-name"
                    name="versionName"
                    type="text"
                    className="form-control"
                    placeholder="Example: Version 2.0"
                    value={formData.versionName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="change-summary" className="form-label">
                    Change Summary
                  </label>

                  <textarea
                    id="change-summary"
                    name="changeSummary"
                    rows="3"
                    className="form-control"
                    placeholder="Describe the changes made in this version"
                    value={formData.changeSummary}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="mb-4">
                  <label htmlFor="version-content" className="form-label">
                    Version Content
                  </label>

                  <textarea
                    id="version-content"
                    name="content"
                    rows="10"
                    className="form-control"
                    placeholder="Enter document content for this version"
                    value={formData.content}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      onClose
                        ? onClose()
                        : navigate(`/documents/${documentId}/versions`)
                    }
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Save Version"}
                  </button>
                </div>
              </form>
            </div>

            <div className="card-footer bg-white">
              <small className="text-muted">
                Creating a version preserves the current document state.
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VersionForm;