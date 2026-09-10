import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

export default function Navbar() {
  const auth = useSelector((state) => state.auth || {});
  const { username, role } = auth;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [theme, setTheme] = useState(localStorage.getItem('draftdash_theme') || 'dark');

  useEffect(() => {
    document.body.className = theme === 'dark' ? 'theme-dark' : 'theme-light';
    localStorage.setItem('draftdash_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLogout = () => {
    dispatch(logout());
    if (navigate) navigate('/login');
  };

  const navLinkStyle = ({ isActive }) => ({
    textDecoration: 'none',
    color: isActive ? '#38bdf8' : '#94a3b8',
    fontWeight: isActive ? 700 : 500,
    fontSize: '13px',
    padding: '7px 12px',
    borderRadius: '6px',
    background: isActive ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
    border: isActive ? '1px solid rgba(56, 189, 248, 0.2)' : '1px solid transparent',
    transition: 'all 0.15s ease',
  });

  return (
    <header
      style={{
        background: theme === 'dark' ? '#0f172a' : '#ffffff',
        borderBottom: theme === 'dark' ? '1px solid #1e293b' : '1px solid #e2e8f0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'background 0.2s ease',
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
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '15px',
              }}
            >
              DD
            </span>
            <span style={{ fontSize: '18px', fontWeight: 800, color: theme === 'dark' ? '#f8fafc' : '#0f172a', letterSpacing: '-0.3px' }}>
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
            aria-label="Toggle visual theme"
            style={{
              background: 'none',
              border: `1px solid ${theme === 'dark' ? '#334155' : '#cbd5e1'}`,
              borderRadius: '50%',
              width: '34px',
              height: '34px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              color: theme === 'dark' ? '#f8fafc' : '#0f172a',
            }}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {username && (
            <>
              <span style={{ fontSize: '13px', color: theme === 'dark' ? '#94a3b8' : '#64748b' }}>
                Welcome back, <strong style={{ color: theme === 'dark' ? '#f1f5f9' : '#0f172a' }}>{username}</strong>
                <span
                  style={{
                    marginLeft: '8px',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    background: 'rgba(99, 102, 241, 0.15)',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#818cf8',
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
                  border: `1px solid ${theme === 'dark' ? '#334155' : '#cbd5e1'}`,
                  background: theme === 'dark' ? '#1e293b' : '#f8fafc',
                  color: theme === 'dark' ? '#f8fafc' : '#0f172a',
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