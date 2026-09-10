import React, { useState, useEffect } from 'react';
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
  const [isDark, setIsDark] = useState(true);
  const [rememberMe, setRememberMe] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth || {});
  const loading = auth.loading;
  const error = auth.error;

  // Auto-fill and switch to login mode when clicking demo accounts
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

  // Color tokens based on current theme
  const theme = isDark
    ? {
        bg: 'linear-gradient(135deg, #090a16 0%, #0d1127 50%, #0b0c1b 100%)',
        cardBg: 'rgba(15, 23, 42, 0.85)',
        cardBorder: '1px solid rgba(99, 102, 241, 0.25)',
        cardShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 35px rgba(99, 102, 241, 0.15)',
        textPrimary: '#ffffff',
        textSecondary: '#94a3b8',
        inputBg: '#090d1f',
        inputBorder: '#1e293b',
        tabActiveBg: '#3b82f6',
        tabActiveText: '#ffffff',
        tabInactiveText: '#64748b',
        demoCardBg: 'rgba(30, 41, 59, 0.5)',
        demoCardBorder: 'rgba(51, 65, 85, 0.8)',
        demoCardHover: 'rgba(99, 102, 241, 0.25)',
      }
    : {
        bg: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
        cardBg: '#ffffff',
        cardBorder: '1px solid #cbd5e1',
        cardShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        textPrimary: '#0f172a',
        textSecondary: '#64748b',
        inputBg: '#f8fafc',
        inputBorder: '#cbd5e1',
        tabActiveBg: '#4f46e5',
        tabActiveText: '#ffffff',
        tabInactiveText: '#64748b',
        demoCardBg: '#f8fafc',
        demoCardBorder: '#e2e8f0',
        demoCardHover: '#e0e7ff',
      };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: theme.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        position: 'relative',
        boxSizing: 'border-box',
        transition: 'background 0.3s ease',
      }}
    >
      {/* Top Bar Header */}
      <header
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: '16px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '18px',
              boxShadow: '0 0 15px rgba(99, 102, 241, 0.5)',
            }}
          >
            DD
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, color: theme.textPrimary, letterSpacing: '-0.3px' }}>
              DraftDash
            </span>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                color: '#60a5fa',
                background: 'rgba(37, 99, 235, 0.15)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                padding: '2px 8px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6' }} />
              SOC-2 SECURE
            </span>
          </div>
        </div>

        {/* Theme Toggle & Status Action */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
            style={{
              background: 'transparent',
              border: `1px solid ${theme.inputBorder}`,
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              cursor: 'pointer',
              color: theme.textSecondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              transition: 'all 0.2s ease',
            }}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
          <button
            type="button"
            onClick={() => setMode('login')}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
              color: '#ffffff',
              border: 'none',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.35)',
            }}
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Main Login Card */}
      <div
        className="login-card"
        style={{
          maxWidth: '480px',
          width: '100%',
          background: theme.cardBg,
          backdropFilter: 'blur(16px)',
          borderRadius: '20px',
          padding: '36px 32px',
          boxShadow: theme.cardShadow,
          border: theme.cardBorder,
          boxSizing: 'border-box',
          marginTop: '40px',
          transition: 'all 0.3s ease',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: theme.textPrimary, letterSpacing: '-0.5px' }}>
            Sign in to DraftDash
          </h2>
          <p style={{ margin: '6px 0 0 0', fontSize: '13px', color: theme.textSecondary }}>
            Collaborative Document Versioning & Audit Platform
          </p>
        </div>

        {error && (
          <div
            className="form-error-banner"
            style={{
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#f87171',
              padding: '12px 16px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontSize: '13px',
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}

        {/* Tab Toggle */}
        <div
          style={{
            display: 'flex',
            background: isDark ? '#080c1a' : '#f1f5f9',
            padding: '4px',
            borderRadius: '10px',
            marginBottom: '24px',
            border: `1px solid ${theme.inputBorder}`,
          }}
        >
          <button
            type="button"
            onClick={() => setMode('login')}
            style={{
              flex: 1,
              padding: '10px 0',
              border: 'none',
              borderRadius: '8px',
              background: mode === 'login' ? theme.tabActiveBg : 'transparent',
              color: mode === 'login' ? theme.tabActiveText : theme.tabInactiveText,
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            style={{
              flex: 1,
              padding: '10px 0',
              border: 'none',
              borderRadius: '8px',
              background: mode === 'register' ? theme.tabActiveBg : 'transparent',
              color: mode === 'register' ? theme.tabActiveText : theme.tabInactiveText,
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="login-username"
              style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: theme.textSecondary, marginBottom: '6px' }}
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
                padding: '12px 14px',
                borderRadius: '10px',
                border: `1px solid ${theme.inputBorder}`,
                background: theme.inputBg,
                color: theme.textPrimary,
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
                style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: theme.textSecondary, marginBottom: '6px' }}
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
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: `1px solid ${theme.inputBorder}`,
                  background: theme.inputBg,
                  color: theme.textPrimary,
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
                style={{ fontSize: '12px', fontWeight: 600, color: theme.textSecondary }}
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#60a5fa',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: 0,
                }}
              >
                <span>👁</span> {showPassword ? 'Hide' : 'Show'}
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
                padding: '12px 14px',
                borderRadius: '10px',
                border: `1px solid ${theme.inputBorder}`,
                background: theme.inputBg,
                color: theme.textPrimary,
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>

          {/* Password Security Meter */}
          {password && (
            <div>
              <div style={{ display: 'flex', gap: '6px', marginBottom: '4px' }}>
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: strength.level >= 1 ? strength.color : '#334155' }} />
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: strength.level >= 2 ? strength.color : '#334155' }} />
                <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: strength.level >= 3 ? strength.color : '#334155' }} />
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
                style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: theme.textSecondary, marginBottom: '6px' }}
              >
                Platform Role
              </label>
              <select
                id="login-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: `1px solid ${theme.inputBorder}`,
                  background: theme.inputBg,
                  color: theme.textPrimary,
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

          {/* Utility Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: theme.textSecondary, margin: '2px 0' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: '#3b82f6', borderRadius: '4px' }}
              />
              Remember me
            </label>
            <span style={{ color: '#60a5fa', cursor: 'pointer', fontWeight: 500 }}>
              Forgot Password?
            </span>
          </div>

          <button
            id="login-submit"
            type="submit"
            disabled={loading}
            style={{
              padding: '14px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              color: '#ffffff',
              border: 'none',
              fontWeight: 700,
              fontSize: '15px',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 20px rgba(59, 130, 246, 0.4)',
              transition: 'all 0.2s ease',
              marginTop: '4px',
            }}
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Clickable Demo Accounts Section */}
        <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: `1px solid ${theme.inputBorder}` }}>
          <div style={{ fontSize: '11px', fontWeight: 800, color: theme.textSecondary, letterSpacing: '0.8px', marginBottom: '12px', textTransform: 'uppercase' }}>
            Demo accounts:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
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
                  padding: '10px 12px',
                  borderRadius: '10px',
                  background: theme.demoCardBg,
                  border: `1px solid ${theme.demoCardBorder}`,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#6366f1')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = theme.demoCardBorder)}
              >
                <div style={{ fontSize: '10px', fontWeight: 800, color: '#60a5fa', marginBottom: '2px' }}>
                  {account.role}
                </div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: theme.textPrimary }}>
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