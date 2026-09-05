import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  createWorkspace,
  clearWorkspaceError,
  clearWorkspaceSuccess
} from "../../store/slices/workspaceSlice";

const WorkspaceForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, success, error } = useSelector(
    (state) => state.workspaces
  );

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    capacity: 10
  });

  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    dispatch(clearWorkspaceError());
    dispatch(clearWorkspaceSuccess());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      navigate("/workspaces");
    }
  }, [success, navigate]);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setValidationError("");

    if (formData.name.trim().length < 3) {
      setValidationError("Workspace name must contain at least 3 characters.");
      return;
    }

    if (Number(formData.capacity) < 1) {
      setValidationError("Workspace capacity must be at least 1.");
      return;
    }

    dispatch(
      createWorkspace({
        name: formData.name.trim(),
        description: formData.description.trim(),
        capacity: Number(formData.capacity)
      })
    );
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Create Workspace</h4>
            </div>

            <div className="card-body">
              {validationError && (
                <div className="alert alert-warning">{validationError}</div>
              )}

              {error && (
                <div className="alert alert-danger">{error}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="workspace-name" className="form-label">
                    Workspace Name
                  </label>

                  <input
                    id="workspace-name"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Enter workspace name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="workspace-description" className="form-label">
                    Description
                  </label>

                  <textarea
                    id="workspace-description"
                    name="description"
                    className="form-control"
                    rows="4"
                    placeholder="Enter workspace description"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="workspace-capacity" className="form-label">
                    Member Capacity
                  </label>

                  <input
                    id="workspace-capacity"
                    name="capacity"
                    type="number"
                    className="form-control"
                    min="1"
                    value={formData.capacity}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/workspaces")}
                  >
                    Cancel
                  </button>

                  <button
                    id="create-workspace-submit"
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Create Workspace"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkspaceForm;