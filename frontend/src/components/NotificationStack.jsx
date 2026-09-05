import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearAuthError,
  clearAuthSuccess
} from "../store/slices/authSlice";
import { clearWorkspaceError } from "../store/slices/workspaceSlice";
import { clearDocumentError } from "../store/slices/documentSlice";
import { clearVersionError } from "../store/slices/versionSlice";
import { clearReviewError } from "../store/slices/reviewSlice";
import { clearAuditError } from "../store/slices/auditSlice";

const NotificationStack = () => {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);
  const workspaces = useSelector((state) => state.workspaces);
  const documents = useSelector((state) => state.documents);
  const versions = useSelector((state) => state.versions);
  const reviews = useSelector((state) => state.reviews);
  const audit = useSelector((state) => state.audit);

  const notifications = [
    auth.error && {
      id: "auth-error",
      type: "danger",
      message: auth.error,
      action: () => dispatch(clearAuthError())
    },
    auth.success && {
      id: "auth-success",
      type: "success",
      message: "Authentication successful.",
      action: () => dispatch(clearAuthSuccess())
    },
    workspaces.error && {
      id: "workspace-error",
      type: "danger",
      message: workspaces.error,
      action: () => dispatch(clearWorkspaceError())
    },
    documents.error && {
      id: "document-error",
      type: "danger",
      message: documents.error,
      action: () => dispatch(clearDocumentError())
    },
    versions.error && {
      id: "version-error",
      type: "danger",
      message: versions.error,
      action: () => dispatch(clearVersionError())
    },
    reviews.error && {
      id: "review-error",
      type: "danger",
      message: reviews.error,
      action: () => dispatch(clearReviewError())
    },
    audit.error && {
      id: "audit-error",
      type: "danger",
      message: audit.error,
      action: () => dispatch(clearAuditError())
    }
  ].filter(Boolean);

  return (
    <div className="notification-stack position-fixed top-0 end-0 p-3">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`alert alert-${notification.type} alert-dismissible fade show shadow mb-2`}
          role="alert"
        >
          {notification.message}

          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={notification.action}
          ></button>
        </div>
      ))}
    </div>
  );
};

export default NotificationStack;