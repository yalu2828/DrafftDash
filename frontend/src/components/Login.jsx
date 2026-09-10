import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser, clearAuthError } from '../store/slices/authSlice';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('director');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('director123');
  const [role, setRole] = useState('CONTENT_CREATOR');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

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

  const calculateStrength = (pwd) => {
    if (!pwd) return { level: 0, text: 'Empty', color: '#475569' };
    if (pwd.length < 6) return { level: 1, text: 'Weak', color: '#ef4444' };
    if (pwd.length < 10) return { level: 2, text: 'Medium', color: '#f59e0b' };
    return { level: 3, text: 'Strong', color: '#10b981' };
  };

  const strength = calculateStrength(password);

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
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at top, #111827 0%, #080c16 60%, #030712 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        position: 'relative',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Banner Branding */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: '16px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '17px',
              boxShadow: '0 0 16px rgba(99, 102, 241, 0.4)',
            }}
          >
            DD
          </div>
          <span style={{ fontSize: '18px', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.3px' }}>
            DraftDash
          </span>
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              color: '#38bdf8',
              background: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              padding: '2px 8px',
              borderRadius: '12px',
              marginLeft: '6px',
            }}
          >
            ● SOC-2 SECURE
          </span>
        </div>
      </div>

      {/* Main Glassmorphic Card */}
      <div
        className="login-card"
        style={{
          maxWidth: '460px',
          width: '100%',
          background: 'rgba(17, 24, 39, 0.85)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '36px 32px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 25px rgba(99, 102, 241, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxSizing: 'border-box',
          marginTop: '32px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.4px' }}>
            Sign in to DraftDash
          </h2>
          <p style={{ margin: '6px 0 0 0', fontSize: '13px', color: '#94a3b8' }}>
            Collaborative document versioning & quality control platform
          </p>
        </div>

        {error && (
          <div
            className="form-error-banner"
            style={{
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              color: '#fca5a5',
              padding: '12px 16px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontSize: '13px',
              textAlign: 'center',
              fontWeight: 500,
            }}
          >
            {error}
          </div>
        )}

        {/* Tab Toggle */}
        <div
          style={{
            display: 'flex',
            background: '#0b0f19',
            padding: '4px',
            borderRadius: '10px',
            marginBottom: '22px',
            border: '1px solid #1e293b',
          }}
        >
          <button
            type="button"
            onClick={() => setMode('login')}
            style={{
              flex: 1,
              padding: '9px 0',
              border: 'none',
              borderRadius: '7px',
              background: mode === 'login' ? '#4f46e5' : 'transparent',
              color: mode === 'login' ? '#ffffff' : '#94a3b8',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            style={{
              flex: 1,
              padding: '9px 0',
              border: 'none',
              borderRadius: '7px',
              background: mode === 'register' ? '#4f46e5' : 'transparent',
              color: mode === 'register' ? '#ffffff' : '#94a3b8',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="login-username"
              style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}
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
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#0b0f19',
                color: '#f8fafc',
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label
                htmlFor="login-email"
                style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}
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
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: '8px',
                  border: '1px solid #334155',
                  background: '#0b0f19',
                  color: '#f8fafc',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  outline: 'none',
                }}
              />
            </div>
          )}

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label
                htmlFor="login-password"
                style={{ fontSize: '12px', fontWeight: 600, color: '#cbd5e1' }}
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#818cf8',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: 0,
                }}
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
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid #334155',
                background: '#0b0f19',
                color: '#f8fafc',
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>

          {/* Security strength visual meter */}
          {password && (
            <div>
              <div style={{ display: 'flex', gap: '6px', marginBottom: '4px' }}>
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: strength.level >= 1 ? strength.color : '#1e293b' }} />
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: strength.level >= 2 ? strength.color : '#1e293b' }} />
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: strength.level >= 3 ? strength.color : '#1e293b' }} />
              </div>
              <span style={{ fontSize: '11px', color: strength.color, fontWeight: 600 }}>
                Security: {strength.text}
              </span>
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label
                htmlFor="login-role"
                style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}
              >
                Platform Role
              </label>
              <select
                id="login-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: '8px',
                  border: '1px solid #334155',
                  background: '#0b0f19',
                  color: '#f8fafc',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  outline: 'none',
                }}
              >
                <option value="CONTENT_CREATOR">CONTENT_CREATOR</option>
                <option value="QUALITY_REVIEWER">QUALITY_REVIEWER</option>
                <option value="GUEST_OBSERVER">GUEST_OBSERVER</option>
                <option value="PROJECT_DIRECTOR">PROJECT_DIRECTOR</option>
              </select>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#94a3b8' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: '#4f46e5', borderRadius: '4px' }}
              />
              Remember me
            </label>
            <span style={{ color: '#818cf8', cursor: 'pointer' }}>Forgot Password?</span>
          </div>

          <button
            id="login-submit"
            type="submit"
            disabled={loading}
            style={{
              padding: '13px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              color: '#ffffff',
              border: 'none',
              fontWeight: 700,
              fontSize: '15px',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 15px rgba(79, 70, 229, 0.4)',
              transition: 'all 0.15s ease',
              marginTop: '4px',
            }}
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Demo Accounts Card Grid */}
        <div style={{ marginTop: '26px', paddingTop: '18px', borderTop: '1px solid #1e293b' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#94a3b8', letterSpacing: '0.6px', marginBottom: '10px', textTransform: 'uppercase' }}>
            Demo accounts:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {[
              { role: 'DIRECTOR', user: 'director', pass: 'director123' },
              { role: 'CREATOR', user: 'creator', pass: 'creator123' },
              { role: 'REVIEWER', user: 'reviewer', pass: 'reviewer123' },
              { role: 'GUEST', user: 'guest', pass: 'guest123' },
            ].map((account) => (
              <div
                key={account.user}
                onClick={() => handleSelectDemo(account.user, account.pass)}
                style={{
                  padding: '9px 12px',
                  borderRadius: '8px',
                  background: 'rgba(30, 41, 59, 0.5)',
                  border: '1px solid #334155',
                  cursor: 'pointer',
                  transition: 'border-color 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#6366f1')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#334155')}
              >
                <div style={{ fontSize: '10px', fontWeight: 800, color: '#818cf8', marginBottom: '1px' }}>
                  {account.role}
                </div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: '#f1f5f9' }}>
                  {account.user}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}