import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../store/slices/authSlice';

const DEMO_ACCOUNTS = [
  { role: 'PROJECT_DIRECTOR', username: 'director', password: 'director123', label: 'Director' },
  { role: 'CONTENT_CREATOR', username: 'creator', password: 'creator123', label: 'Creator' },
  { role: 'QUALITY_REVIEWER', username: 'reviewer', password: 'reviewer123', label: 'Reviewer' },
  { role: 'GUEST_OBSERVER', username: 'guest', password: 'guest123', label: 'Guest' }
];

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth || {});

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CONTENT_CREATOR');
  const [validationError, setValidationError] = useState('');

  const handleFillDemo = (demo) => {
    setUsername(demo.username);
    setPassword(demo.password);
    setValidationError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!username.trim()) {
      setValidationError('Username is required.');
      return;
    }

    if (password.length < 8) {
      setValidationError('Password must be at least 8 characters long.');
      return;
    }

    if (mode === 'register') {
      if (!email.trim()) {
        setValidationError('Email is required.');
        return;
      }
      const res = await dispatch(registerUser({ username, email, password, role }));
      if (!res.error) {
        navigate('/');
      }
    } else {
      const res = await dispatch(loginUser({ username, password }));
      if (!res.error) {
        navigate('/');
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-badge">DD</div>
          <h2>Sign in to DraftDash</h2>
          <p className="login-subtitle">Collaborative Document Versioning Platform</p>
        </div>

        <div className="mode-toggle-tabs">
          <button
            type="button"
            className={`tab-btn ${mode === 'login' ? 'active' : ''}`}
            onClick={() => { setMode('login'); setValidationError(''); }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`tab-btn ${mode === 'register' ? 'active' : ''}`}
            onClick={() => { setMode('register'); setValidationError(''); }}
          >
            Register
          </button>
        </div>

        {(validationError || error) && (
          <div className="form-error-banner" role="alert">
            <span>⚠️ {validationError || error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="login-username">Username</label>
            <input
              id="login-username"
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              autoComplete="username"
              required
            />
          </div>

          {mode === 'register' && (
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              autoComplete="current-password"
              required
            />
          </div>

          {mode === 'register' && (
            <div className="form-group">
              <label htmlFor="login-role">Platform Role</label>
              <select
                id="login-role"
                className="form-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="CONTENT_CREATOR">CONTENT_CREATOR</option>
                <option value="QUALITY_REVIEWER">QUALITY_REVIEWER</option>
                <option value="GUEST_OBSERVER">GUEST_OBSERVER</option>
                <option value="PROJECT_DIRECTOR">PROJECT_DIRECTOR</option>
              </select>
            </div>
          )}

          <button
            id="login-submit"
            type="submit"
            className="btn-submit"
            disabled={loading}
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="demo-accounts-section">
          <h4>Demo accounts:</h4>
          <div className="demo-accounts-grid">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.role}
                type="button"
                className="demo-chip"
                onClick={() => handleFillDemo(acc)}
                title={`Click to fill: ${acc.username} / ${acc.password}`}
              >
                <span className="demo-chip-role">{acc.label}</span>
                <span className="demo-chip-user">{acc.username}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
