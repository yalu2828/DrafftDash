import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useInRouterContext } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './components/layout/Navbar';
import NotificationStack from './components/NotificationStack';
import Login from './components/Login';
import Dashboard from './components/dashboard/Dashboard';
import DocumentList from './components/document/DocumentList';
import WorkspaceList from './components/workspace/WorkspaceList';
import ReviewList from './components/review/ReviewList';
import VersionList from './components/version/VersionList';
import AuditLogList from './components/audit/AuditLogList';

function AppContent() {
  const token = useSelector((state) => state.auth?.token);

  return (
    <div className="app-container" style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div className="notification-stack">
        <NotificationStack />
      </div>
      {token ? (
        <>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/workspaces" element={<WorkspaceList />} />
              <Route path="/documents" element={<DocumentList />} />
              <Route path="/versions" element={<VersionList />} />
              <Route path="/reviews" element={<ReviewList />} />
              <Route path="/audit" element={<AuditLogList />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </>
      ) : (
        <Login />
      )}
    </div>
  );
}

export default function App() {
  const hasRouter = useInRouterContext();

  if (hasRouter) {
    return <AppContent />;
  }

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}