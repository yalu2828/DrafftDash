import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchDocumentVersions,
  restoreVersion
} from "../../store/slices/versionSlice";

const VersionList = () => {
  const { documentId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { versions, loading } = useSelector((state) => state.versions);
  const { role } = useSelector((state) => state.auth);

  const [selectedVersions, setSelectedVersions] = useState([]);

  useEffect(() => {
    dispatch(fetchDocumentVersions(documentId));
  }, [dispatch, documentId]);

  const handleVersionSelect = (versionId) => {
    if (selectedVersions.includes(versionId)) {
      setSelectedVersions(
        selectedVersions.filter((id) => id !== versionId)
      );
    } else if (selectedVersions.length < 2) {
      setSelectedVersions([...selectedVersions, versionId]);
    }
  };

  const handleCompare = () => {
    if (selectedVersions.length === 2) {
      navigate(
        `/documents/${documentId}/versions/compare/${selectedVersions[0]}/${selectedVersions[1]}`
      );
    }
  };

  const handleRestore = (versionId) => {
    dispatch(restoreVersion(versionId));
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading version history...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary">Version History</h2>
          <p className="text-muted mb-0">
            View and compare previous versions of this document.
          </p>
        </div>

        <button
          className="btn btn-primary"
          disabled={selectedVersions.length !== 2}
          onClick={handleCompare}
        >
          Compare Versions
        </button>
      </div>

      {versions.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <h5>No versions available</h5>
            <p className="text-muted mb-0">
              This document has no saved versions yet.
            </p>
          </div>
        </div>
      ) : (
        <div className="card border-0 shadow-sm">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Select</th>
                  <th>Version</th>
                  <th>Created By</th>
                  <th>Created On</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {versions.map((version) => (
                  <tr key={version.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedVersions.includes(version.id)}
                        onChange={() =>
                          handleVersionSelect(version.id)
                        }
                      />
                    </td>

                    <td className="fw-semibold">
                      {version.versionNumber}
                    </td>

                    <td>{version.createdBy}</td>

                    <td>{version.createdAt}</td>

                    <td>
                      <span
                        className={`badge ${
                          version.status === "CURRENT"
                            ? "bg-success"
                            : "bg-secondary"
                        }`}
                      >
                        {version.status}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() =>
                            navigate(`/versions/${version.id}`)
                          }
                        >
                          View
                        </button>

                        {role !== "GUEST_OBSERVER" &&
                          role !== "GUEST" && (
                            <button
                              className="btn btn-outline-success btn-sm"
                              onClick={() =>
                                handleRestore(version.id)
                              }
                            >
                              Restore
                            </button>
                          )}
                      </div>
                    </td>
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

export default VersionList;