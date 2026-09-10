import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

export default function Navbar() {
  const auth = useSelector((state) => state.auth || {});
  const { username, role } = auth;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [theme, setTheme] = useState(() => localStorage.getItem('draftdash_theme') || 'dark');

  useEffect(() => {
    const handleThemeChange = (e) => {
      if (e.detail) setTheme(e.detail);
    };
    window.addEventListener('draftdash_theme_change', handleThemeChange);
    return () => window.removeEventListener('draftdash_theme_change', handleThemeChange);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('draftdash_theme', nextTheme);

    // Apply directly to root and body for immediate CSS variable cascade
    document.documentElement.setAttribute('data-theme', nextTheme);
    document.body.className = nextTheme === 'light' ? 'theme-light' : 'theme-dark';
    document.body.style.backgroundColor = nextTheme === 'light' ? '#f1f5f9' : '#080c16';
    document.body.style.color = nextTheme === 'light' ? '#0f172a' : '#f8fafc';

    // Broadcast to entire app so App.js and all views re-render instantly
    window.dispatchEvent(new CustomEvent('draftdash_theme_change', { detail: nextTheme }));
  };

  const handleLogout = () => {
    dispatch(logout());
    if (navigate) navigate('/login');
  };

  const isDark = theme === 'dark';

  const navLinkStyle = ({ isActive }) => ({
    textDecoration: 'none',
    color: isActive ? '#38bdf8' : isDark ? '#94a3b8' : '#475569',
    fontWeight: isActive ? 700 : 500,
    fontSize: '13px',
    padding: '7px 12px',
    borderRadius: '6px',
    background: isActive ? (isDark ? 'rgba(56, 189, 248, 0.15)' : '#e0f2fe') : 'transparent',
    border: isActive ? (isDark ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid #bae6fd') : '1px solid transparent',
    transition: 'all 0.15s ease',
  });

  return (
    <header
      style={{
        background: isDark ? '#0f172a' : '#ffffff',
        borderBottom: isDark ? '1px solid #1e293b' : '1px solid #cbd5e1',
        boxShadow: isDark ? '0 4px 12px rgba(0,0,0,0.4)' : '0 2px 8px rgba(0,0,0,0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'background 0.2s ease, border-color 0.2s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '15px',
              }}
            >
              DD
            </span>
            <span
              style={{
                fontSize: '18px',
                fontWeight: 800,
                color: isDark ? '#f8fafc' : '#0f172a',
                letterSpacing: '-0.3px',
              }}
            >
              DraftDash
            </span>
          </NavLink>

          <nav style={{ display: 'flex', gap: '6px' }}>
            <NavLink to="/" style={navLinkStyle}>Home</NavLink>
            <NavLink to="/workspaces" style={navLinkStyle}>Workspaces</NavLink>
            <NavLink to="/documents" style={navLinkStyle}>Documents</NavLink>

            {(role === 'PROJECT_DIRECTOR' || role === 'CONTENT_CREATOR') && (
              <NavLink to="/versions" style={navLinkStyle}>Versions</NavLink>
            )}

            {(role === 'PROJECT_DIRECTOR' || role === 'QUALITY_REVIEWER') && (
              <NavLink to="/reviews" style={navLinkStyle}>Reviews</NavLink>
            )}

            {role === 'PROJECT_DIRECTOR' && (
              <NavLink to="/audit" style={navLinkStyle}>Audit Log</NavLink>
            )}
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
            style={{
              background: isDark ? '#1e293b' : '#f1f5f9',
              border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '17px',
              color: isDark ? '#f8fafc' : '#0f172a',
              transition: 'all 0.2s ease',
            }}
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {username && (
            <>
              <span style={{ fontSize: '13px', color: isDark ? '#94a3b8' : '#64748b' }}>
                Welcome back, <strong style={{ color: isDark ? '#f1f5f9' : '#0f172a' }}>{username}</strong>
                <span
                  style={{
                    marginLeft: '8px',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    background: isDark ? 'rgba(99, 102, 241, 0.15)' : '#e0e7ff',
                    border: isDark ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid #c7d2fe',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: isDark ? '#818cf8' : '#4338ca',
                  }}
                >
                  {role}
                </span>
              </span>
              <button
                onClick={handleLogout}
                className="btn-logout"
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                  background: isDark ? '#1e293b' : '#ffffff',
                  color: isDark ? '#f8fafc' : '#334155',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Sign Out
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}