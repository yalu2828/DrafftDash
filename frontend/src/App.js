import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './components/layout/Navbar';
import NotificationStack from './components/NotificationStack';
import Login from './components/Login';
import Dashboard from './components/dashboard/Dashboard';
import WorkspaceList from './components/workspace/WorkspaceList';
import WorkspaceDetail from './components/workspace/WorkspaceDetail';
import DocumentList from './components/document/DocumentList';
import DocumentEditor from './components/document/DocumentEditor';
import VersionList from './components/version/VersionList';
import ReviewList from './components/review/ReviewList';
import AuditLogList from './components/audit/AuditLogList';
import './App.css';

const App = () => {
  const { token } = useSelector((state) => state.auth || {});

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="app-root">
        <NotificationStack />
        <Navbar />

        <main className="main-content-area">
          {!token ? (
            <Routes>
              <Route path="*" element={<Login />} />
            </Routes>
          ) : (
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/workspaces" element={<WorkspaceList />} />
              <Route path="/workspaces/:id" element={<WorkspaceDetail />} />
              <Route path="/documents" element={<DocumentList />} />
              <Route path="/documents/:id/edit" element={<DocumentEditor />} />
              <Route path="/versions" element={<VersionList />} />
              <Route path="/reviews" element={<ReviewList />} />
              <Route path="/audit" element={<AuditLogList />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
