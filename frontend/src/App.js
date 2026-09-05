import React from "react";
import { useSelector } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import NotificationStack from "./components/NotificationStack";
import Navbar from "./components/layout/Navbar";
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
  const { token } = useSelector((state) => state.auth);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  const { token } = useSelector((state) => state.auth);

  return (
    <BrowserRouter>
      <div className="app-container min-vh-100 bg-light">
        <NotificationStack />

        {token && <Navbar />}

        <Routes>
          <Route
            path="/"
            element={
              token ? <Navigate to="/dashboard" replace /> : <Login />
            }
          />

          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/workspaces"
            element={
              <ProtectedRoute>
                <WorkspaceList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/workspaces/new"
            element={
              <ProtectedRoute>
                <WorkspaceForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/workspaces/:id"
            element={
              <ProtectedRoute>
                <WorkspaceDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/documents"
            element={
              <ProtectedRoute>
                <DocumentList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/documents/new"
            element={
              <ProtectedRoute>
                <DocumentForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/documents/:id/edit"
            element={
              <ProtectedRoute>
                <DocumentEditor />
              </ProtectedRoute>
            }
          />

          <Route
            path="/documents/:documentId/versions"
            element={
              <ProtectedRoute>
                <VersionList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/documents/:documentId/versions/new"
            element={
              <ProtectedRoute>
                <VersionForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reviews"
            element={
              <ProtectedRoute>
                <ReviewList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reviews/:reviewId"
            element={
              <ProtectedRoute>
                <ReviewForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/audit-logs"
            element={
              <ProtectedRoute>
                <AuditLogList />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;