import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

export default function Navbar() {
  const { username, role } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navLinkStyle = ({ isActive }) => ({
    textDecoration: 'none',
    color: isActive ? '#4f46e5' : '#475569',
    fontWeight: isActive ? 700 : 500,
    fontSize: '14px',
    padding: '8px 12px',
    borderRadius: '6px',
    background: isActive ? '#eef2ff' : 'transparent',
    transition: 'all 0.15s ease',
  });

  return (
    <header style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#4f46e5', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '15px' }}>
              DD
            </span>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.5px' }}>DraftDash</span>
          </NavLink>

          <nav style={{ display: 'flex', gap: '8px' }}>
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

        {username && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '13px', color: '#64748b' }}>
              Welcome back, <strong style={{ color: '#0f172a' }}>{username}</strong>
              <span style={{ marginLeft: '8px', padding: '2px 8px', borderRadius: '12px', background: '#f1f5f9', fontSize: '11px', fontWeight: 600, color: '#475569' }}>
                {role}
              </span>
            </span>
            <button
              onClick={handleLogout}
              className="btn-logout"
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#475569',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}