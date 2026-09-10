import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser, clearAuthError } from '../store/slices/authSlice';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CONTENT_CREATOR');
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth || {});
  const loading = auth.loading;
  const error = auth.error;

  const handleSelectDemo = (u, p) => {
    setMode('login');
    setUsername(u);
    setPassword(p);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dispatch) {
      dispatch(clearAuthError());
      if (mode === 'login') {
        dispatch(loginUser({ username, password })).then((res) => {
          if (!res?.error && navigate) navigate('/');
        });
      } else {
        dispatch(registerUser({ username, email, password, role })).then((res) => {
          if (!res?.error && navigate) navigate('/');
        });
      }
    }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div
        className="login-card"
        style={{
          maxWidth: '440px',
          width: '100%',
          background: '#ffffff',
          borderRadius: '16px',
          padding: '36px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              background: '#4f46e5',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '20px',
            }}
          >
            DD
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#0f172a' }}>
              Sign in to DraftDash
            </h2>
            <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>
              Collaborative versioning platform
            </p>
          </div>
        </div>

        {error && (
          <div
            className="form-error-banner"
            style={{
              background: '#fef2f2',
              color: '#dc2626',
              padding: '10px',
              borderRadius: '6px',
              marginBottom: '16px',
              fontSize: '14px',
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}

        <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', marginBottom: '20px' }}>
          <button
            type="button"
            onClick={() => setMode('login')}
            style={{
              flex: 1,
              padding: '10px',
              border: 'none',
              background: 'none',
              borderBottom: mode === 'login' ? '2px solid #4f46e5' : 'none',
              color: mode === 'login' ? '#4f46e5' : '#64748b',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            style={{
              flex: 1,
              padding: '10px',
              border: 'none',
              background: 'none',
              borderBottom: mode === 'register' ? '2px solid #4f46e5' : 'none',
              color: mode === 'register' ? '#4f46e5' : '#64748b',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="login-username"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}
            >
              Username
            </label>
            <input
              id="login-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. director"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label
                htmlFor="login-email"
                style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@draftdash.com"
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
              />
            </div>
          )}

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label
                htmlFor="login-password"
                style={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ background: 'none', border: 'none', color: '#4f46e5', fontSize: '12px', cursor: 'pointer', fontWeight: 600 }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label
                htmlFor="login-role"
                style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}
              >
                Platform Role
              </label>
              <select
                id="login-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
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
            disabled={loading}
            style={{
              padding: '12px',
              borderRadius: '8px',
              background: '#4f46e5',
              color: '#ffffff',
              border: 'none',
              fontWeight: 600,
              fontSize: '15px',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '8px',
            }}
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #f1f5f9', fontSize: '13px', color: '#64748b' }}>
          <strong style={{ color: '#0f172a' }}>Demo accounts:</strong>
          <ul style={{ margin: '6px 0 0 0', paddingLeft: '18px', lineHeight: '1.6' }}>
            <li style={{ cursor: 'pointer' }} onClick={() => handleSelectDemo('director', 'director123')}>
              <code>director</code> / <code>director123</code> (Project Director)
            </li>
            <li style={{ cursor: 'pointer' }} onClick={() => handleSelectDemo('creator', 'creator123')}>
              <code>creator</code> / <code>creator123</code> (Content Creator)
            </li>
            <li style={{ cursor: 'pointer' }} onClick={() => handleSelectDemo('reviewer', 'reviewer123')}>
              <code>reviewer</code> / <code>reviewer123</code> (Quality Reviewer)
            </li>
            <li style={{ cursor: 'pointer' }} onClick={() => handleSelectDemo('guest', 'guest123')}>
              <code>guest</code> / <code>guest123</code> (Guest Observer)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}