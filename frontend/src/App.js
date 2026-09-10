import React, { useContext, useState, useEffect } from 'react';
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

  const [theme, setTheme] = useState(() => localStorage.getItem('draftdash_theme') || 'dark');

  useEffect(() => {
    const handleThemeEvent = (e) => {
      if (e.detail) setTheme(e.detail);
    };

    window.addEventListener('draftdash_theme_change', handleThemeEvent);

    // Synchronize document body classes on mount
    document.documentElement.setAttribute('data-theme', theme);
    document.body.className = theme === 'light' ? 'theme-light' : 'theme-dark';
    document.body.style.backgroundColor = theme === 'light' ? '#f1f5f9' : '#080c16';
    document.body.style.color = theme === 'light' ? '#0f172a' : '#f8fafc';

    return () => window.removeEventListener('draftdash_theme_change', handleThemeEvent);
  }, [theme]);

  const isDark = theme === 'dark';

  return (
    <div
      className={`app-container ${isDark ? 'theme-dark' : 'theme-light'}`}
      style={{
        minHeight: '100vh',
        backgroundColor: isDark ? '#080c16' : '#f1f5f9',
        color: isDark ? '#f8fafc' : '#0f172a',
        fontFamily: 'Inter, system-ui, sans-serif',
        transition: 'background-color 0.2s ease, color 0.2s ease',
      }}
    >
      <div className="notification-stack">
        <NotificationStack />
      </div>
      {token ? (
        <>
          <Navbar />
          <main style={{ minHeight: 'calc(100vh - 64px)' }}>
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