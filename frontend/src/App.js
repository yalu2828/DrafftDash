import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import NotificationStack from "./components/NotificationStack";

import Login from "./components/Login";
import Dashboard from "./components/dashboard/Dashboard";

import WorkspaceList from "./components/workspace/WorkspaceList";
import WorkspaceForm from "./components/workspace/WorkspaceForm";
import WorkspaceDetail from "./components/workspace/WorkspaceDetail";

import DocumentList from "./components/document/DocumentList";
import DocumentForm from "./components/document/DocumentForm";
import DocumentEditor from "./components/document/DocumentEditor";

import VersionList from "./components/version/VersionList";
import VersionForm from "./components/version/VersionForm";

import ReviewList from "./components/review/ReviewList";
import ReviewForm from "./components/review/ReviewForm";

import AuditLogList from "./components/audit/AuditLogList";

const ProtectedRoute = ({ children }) => {
  const token = useSelector((state) => state.auth.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <div className="app-container">
      <NotificationStack />

      {token && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={
            token ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            token ? (
              <Dashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/documents"
          element={
            token ? (
              <DocumentList />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/documents/new"
          element={
            token ? (
              <DocumentForm />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/workspaces"
          element={
            token ? (
              <WorkspaceList />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/workspaces/new"
          element={
            token ? (
              <WorkspaceForm />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/workspaces/:id"
          element={
            token ? (
              <WorkspaceDetail />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/reviews"
          element={
            token ? (
              <ReviewList />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/audit-logs"
          element={
            token ? (
              <AuditLogList />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </div>
  );
}

export default App;