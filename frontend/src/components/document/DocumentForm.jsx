import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { fetchWorkspaces } from "../../store/slices/workspaceSlice";
import { createDocument } from "../../store/slices/documentSlice";

function DocumentForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const workspaces = useSelector((state) => state.workspaces.workspaces || []);

  const [formData, setFormData] = useState({
    title: "",
    workspaceId: "",
  });

  useEffect(() => {
    dispatch(fetchWorkspaces());
  }, [dispatch]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    dispatch(createDocument(formData));
    navigate("/documents");
  };

  return (
    <div className="container mt-4">
      <h2>Create Document</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>

          <input
            id="title"
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="workspaceId" className="form-label">
            Workspace
          </label>

          <select
            id="workspaceId"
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

        <button type="submit" className="btn btn-primary">
          Create Document
        </button>
      </form>
    </div>
  );
}

export default DocumentForm;