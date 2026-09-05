import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, username, role } = useSelector((state) => state.auth || {});

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isDirector = role === 'PROJECT_DIRECTOR';
  const isCreator = role === 'CONTENT_CREATOR';
  const isReviewer = role === 'QUALITY_REVIEWER';

  return (
    <header className="app-navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <NavLink to="/" className="brand-link">
            <span className="brand-logo">DD</span>
            <span className="brand-title">DraftDash</span>
          </NavLink>
        </div>

        <nav className="navbar-links" aria-label="Main Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>

          <NavLink
            to="/workspaces"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Workspaces
          </NavLink>

          <NavLink
            to="/documents"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Documents
          </NavLink>

          {(isDirector || isCreator) && (
            <NavLink
              to="/versions"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              Versions
            </NavLink>
          )}

          {(isDirector || isReviewer) && (
            <NavLink
              to="/reviews"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              Reviews
            </NavLink>
          )}

          {isDirector && (
            <NavLink
              to="/audit"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              Audit Log
            </NavLink>
          )}
        </nav>

        <div className="navbar-actions">
          {token ? (
            <div className="user-profile">
              <span className="welcome-text">
                Welcome back, <strong>{username || 'User'}</strong>
              </span>
              {role && <span className="role-tag">{role}</span>}
              <button
                type="button"
                className="btn-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login" className="btn-login-nav">
              Sign In
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
