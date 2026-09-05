import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  createWorkspace,
  fetchWorkspaces,
} from "../../store/slices/workspaceSlice";

function WorkspaceForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    memberLimit: 10,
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

    dispatch(createWorkspace(formData));
    navigate("/workspaces");
  };

  return (
    <div className="container mt-4">
      <h2>Create Workspace</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Workspace Name
          </label>

          <input
            id="name"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>

          <textarea
            id="description"
            name="description"
            className="form-control"
            rows="4"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="memberLimit" className="form-label">
            Member Limit
          </label>

          <input
            id="memberLimit"
            name="memberLimit"
            type="number"
            className="form-control"
            value={formData.memberLimit}
            onChange={handleChange}
            min="1"
          />
        </div>

        <button type="submit" className="btn btn-success">
          Create Workspace
        </button>
      </form>
    </div>
  );
}

export default WorkspaceForm;