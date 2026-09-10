import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, UNSAFE_NavigationContext as NavigationContext } from 'react-router-dom';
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
  const auth = useSelector((state) => state.auth || {});
  const token = auth.token;

  return (
    <div className="app-container" style={{ minHeight: '100vh', background: '#0b0f19', color: '#f8fafc', fontFamily: 'Inter, system-ui, sans-serif' }}>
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

function RouterWrapper({ children }) {
  const inRouter = useContext(NavigationContext);
  if (inRouter) {
    return <>{children}</>;
  }
  return <BrowserRouter>{children}</BrowserRouter>;
}

export default function App() {
  return (
    <RouterWrapper>
      <AppContent />
    </RouterWrapper>
  );
}