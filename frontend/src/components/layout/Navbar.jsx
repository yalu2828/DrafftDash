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
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      document.body.className = 'theme-light';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.body.className = 'theme-dark';
    }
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
    color: isActive ? '#38bdf8' : 'var(--text-secondary, #94a3b8)',
    fontWeight: isActive ? 700 : 500,
    fontSize: '13px',
    padding: '7px 12px',
    borderRadius: '6px',
    background: isActive ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
    border: isActive ? '1px solid rgba(56, 189, 248, 0.25)' : '1px solid transparent',
    transition: 'all 0.15s ease',
  });

  return (
    <header
      style={{
        background: 'var(--nav-bg, #0f172a)',
        borderBottom: '1px solid var(--border-color, #1e293b)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'background-color 0.25s ease, border-color 0.25s ease',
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
                color: 'var(--text-primary, #f8fafc)',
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
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            style={{
              background: 'var(--card-subtle, #1e293b)',
              border: '1px solid var(--border-color, #334155)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '17px',
              color: 'var(--text-primary, #f8fafc)',
              transition: 'all 0.2s ease',
            }}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {username && (
            <>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary, #94a3b8)' }}>
                Welcome back, <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>{username}</strong>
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
                  border: '1px solid var(--border-color, #334155)',
                  background: 'var(--card-subtle, #1e293b)',
                  color: 'var(--text-primary, #f8fafc)',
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