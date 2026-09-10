// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { Eye, EyeOff, ShieldCheck, Lock, User, Mail } from 'lucide-react';
// import { loginUser, logout } from '../store/slices/authSlice';
// import authService from '../services/authService';
// import { showNotification } from './NotificationStack';

// const DEMO_ACCOUNTS = [
//   { role: 'PROJECT_DIRECTOR', username: 'director', password: 'director123', label: 'Director' },
//   { role: 'CONTENT_CREATOR', username: 'creator', password: 'creator123', label: 'Creator' },
//   { role: 'QUALITY_REVIEWER', username: 'reviewer', password: 'reviewer123', label: 'Reviewer' },
//   { role: 'GUEST_OBSERVER', username: 'guest', password: 'guest123', label: 'Guest' }
// ];

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { loading, error } = useSelector((state) => state.auth || {});

//   const [mode, setMode] = useState('login'); // 'login' | 'register'
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('CONTENT_CREATOR');
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(true);
//   const [validationError, setValidationError] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   const handleFillDemo = (demo) => {
//     setUsername(demo.username);
//     setPassword(demo.password);
//     setValidationError('');
//   };

//   const getPasswordStrength = (pass) => {
//     if (!pass) return { score: 0, label: '', colorClass: '' };
//     let score = 0;
//     if (pass.length >= 8) score += 1;
//     if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score += 1;
//     if (/\d/.test(pass) || /[^A-Za-z0-9]/.test(pass)) score += 1;

//     if (score === 1) return { score: 1, label: 'Weak', colorClass: 'strength-weak' };
//     if (score === 2) return { score: 2, label: 'Medium', colorClass: 'strength-medium' };
//     return { score: 3, label: 'Strong', colorClass: 'strength-strong' };
//   };

//   const strength = getPasswordStrength(password);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setValidationError('');

//     if (!username.trim()) {
//       setValidationError('Username is required.');
//       return;
//     }

//     if (password.length < 8) {
//       setValidationError('Password must be at least 8 characters long.');
//       return;
//     }

//     if (mode === 'register') {
//       if (!email.trim()) {
//         setValidationError('Email is required.');
//         return;
//       }
//       try {
//         setSubmitting(true);
//         await authService.register({ username, email, password, role });
//         dispatch(logout());
//         setUsername('');
//         setEmail('');
//         setPassword('');
//         setValidationError('');
//         setMode('login');
//         showNotification('Account created successfully. Please sign in.', 'success');
//       } catch (err) {
//         setValidationError(err.response?.data?.message || err.message || 'Registration failed');
//       } finally {
//         setSubmitting(false);
//       }
//     } else {
//       const res = await dispatch(loginUser({ username, password }));
//       if (!res.error) {
//         navigate('/');
//       }
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <div className="login-header">
//           <div className="login-security-indicator">
//             <ShieldCheck size={14} />
//             {/* <span>256-Bit Encrypted Perimeter</span> */}
//           </div>
//           <div>
//             <div className="logo-badge">DD</div>
//           </div>
//           <h2>Sign in to DraftDash</h2>
//           <p className="login-subtitle">Collaborative Document Versioning & Audit Platform</p>
//         </div>

//         <div className="mode-toggle-tabs">
//           <button
//             type="button"
//             className={`tab-btn ${mode === 'login' ? 'active' : ''}`}
//             onClick={() => { setMode('login'); setValidationError(''); }}
//           >
//             Sign In
//           </button>
//           <button
//             type="button"
//             className={`tab-btn ${mode === 'register' ? 'active' : ''}`}
//             onClick={() => { setMode('register'); setValidationError(''); }}
//           >
//             Register
//           </button>
//         </div>

//         {(validationError || error) && (
//           <div className="form-error-banner" role="alert">
//             <span>⚠️ {validationError || error}</span>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="auth-form">
//           <div className="form-group">
//             <label htmlFor="login-username">Username</label>
//             <input
//               id="login-username"
//               type="text"
//               className="form-input"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               placeholder="Enter your username"
//               autoComplete="username"
//               required
//             />
//           </div>

//           {mode === 'register' && (
//             <div className="form-group">
//               <label htmlFor="login-email">Email</label>
//               <input
//                 id="login-email"
//                 type="email"
//                 className="form-input"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="name@enterprise.com"
//                 autoComplete="email"
//                 required
//               />
//             </div>
//           )}

//           <div className="form-group">
//             <label htmlFor="login-password">Password</label>
//             <div className="password-input-container">
//               <input
//                 id="login-password"
//                 type={showPassword ? 'text' : 'password'}
//                 className="form-input"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Minimum 8 characters"
//                 autoComplete="current-password"
//                 required
//               />
//               <button
//                 type="button"
//                 className="password-toggle-btn"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 aria-label={showPassword ? 'Hide secret' : 'Reveal secret'}
//               >
//                 {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//               </button>
//             </div>

//             {/* Live Password Strength Indicator */}
//             {password && (
//               <div className="password-strength-container">
//                 <div className="password-strength-bars">
//                   <div className={`password-strength-segment ${strength.score >= 1 ? strength.colorClass : ''}`} />
//                   <div className={`password-strength-segment ${strength.score >= 2 ? strength.colorClass : ''}`} />
//                   <div className={`password-strength-segment ${strength.score >= 3 ? strength.colorClass : ''}`} />
//                 </div>
//                 <span className="password-strength-label">
//                   Security: {strength.label}
//                 </span>
//               </div>
//             )}
//           </div>

//           {mode === 'login' && (
//             <div className="login-options-row">
//               <label className="checkbox-label">
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={(e) => setRememberMe(e.target.checked)}
//                 />
//                 <span>Remember me</span>
//               </label>
//               <a href="#forgot" className="forgot-password-link" onClick={(e) => { e.preventDefault(); alert('Please contact your platform director for credential recovery.'); }}>
//                 Forgot Password?
//               </a>
//             </div>
//           )}

//           {mode === 'register' && (
//             <div className="form-group">
//               <label htmlFor="login-role">Platform Role</label>
//               <select
//                 id="login-role"
//                 className="form-select"
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//               >
//                 <option value="CONTENT_CREATOR">CONTENT_CREATOR</option>
//                 <option value="QUALITY_REVIEWER">QUALITY_REVIEWER</option>
//                 <option value="GUEST_OBSERVER">GUEST_OBSERVER</option>
//                 <option value="PROJECT_DIRECTOR">PROJECT_DIRECTOR</option>
//               </select>
//             </div>
//           )}

//           <button
//             id="login-submit"
//             type="submit"
//             className="btn-submit"
//             disabled={loading || submitting}
//           >
//             {submitting ? 'Creating Account...' : (loading ? 'Authenticating...' : (mode === 'login' ? 'Sign In' : 'Create Account'))}
//           </button>
//         </form>

//         <div className="demo-accounts-section">
//           <h4>Demo accounts:</h4>
//           <div className="demo-accounts-grid">
//             {DEMO_ACCOUNTS.map((acc) => (
//               <button
//                 key={acc.role}
//                 type="button"
//                 className="demo-chip"
//                 onClick={() => handleFillDemo(acc)}
//                 title={`Click to fill: ${acc.username} / ${acc.password}`}
//               >
//                 <span className="demo-chip-role">{acc.label}</span>
//                 <span className="demo-chip-user">{acc.username}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, Lock, User, Mail } from 'lucide-react';
import { loginUser, logout } from '../store/slices/authSlice';
import authService from '../services/authService';
import { showNotification } from './NotificationStack';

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
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFillDemo = (demo) => {
    setUsername(demo.username);
    setPassword(demo.password);
    setValidationError('');
  };

  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', colorClass: '' };
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score += 1;
    if (/\d/.test(pass) || /[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score === 1) return { score: 1, label: 'Weak', colorClass: 'strength-weak' };
    if (score === 2) return { score: 2, label: 'Medium', colorClass: 'strength-medium' };
    return { score: 3, label: 'Strong', colorClass: 'strength-strong' };
  };

  const strength = getPasswordStrength(password);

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
      try {
        setSubmitting(true);
        await authService.register({ username, email, password, role });
        dispatch(logout());
        setUsername('');
        setEmail('');
        setPassword('');
        setValidationError('');
        setMode('login');
        showNotification('Account created successfully. Please sign in.', 'success');
      } catch (err) {
        setValidationError(err.response?.data?.message || err.message || 'Registration failed');
      } finally {
        setSubmitting(false);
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
          <div className="login-security-indicator">
            <ShieldCheck size={14} />
            <span>256-Bit Encrypted Perimeter</span>
          </div>
          <div>
            <div className="logo-badge">DD</div>
          </div>
          <h2>Sign in to DraftDash</h2>
          <p className="login-subtitle">Collaborative Document Versioning & Audit Platform</p>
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
                placeholder="name@enterprise.com"
                autoComplete="email"
                required
              />
            </div>
          )}

          <div className="form-group">
            <div className="label-with-action">
              <label htmlFor="login-password">Password</label>
              <button
                type="button"
                className="label-action-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide secret' : 'Reveal secret'}
              >
                {showPassword ? <EyeOff size={13} /> : <Eye size={13} />}
                <span>{showPassword ? 'Hide' : 'Show'}</span>
              </button>
            </div>
            <div className="password-input-container">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                autoComplete="current-password"
                required
              />
            </div>

            {/* Live Password Strength Indicator */}
            {password && (
              <div className="password-strength-container">
                <div className="password-strength-bars">
                  <div className={`password-strength-segment ${strength.score >= 1 ? strength.colorClass : ''}`} />
                  <div className={`password-strength-segment ${strength.score >= 2 ? strength.colorClass : ''}`} />
                  <div className={`password-strength-segment ${strength.score >= 3 ? strength.colorClass : ''}`} />
                </div>
                <span className="password-strength-label">
                  Security: {strength.label}
                </span>
              </div>
            )}
          </div>

          {mode === 'login' && (
            <div className="login-options-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <a href="#forgot" className="forgot-password-link" onClick={(e) => { e.preventDefault(); alert('Please contact your platform director for credential recovery.'); }}>
                Forgot Password?
              </a>
            </div>
          )}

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
            disabled={loading || submitting}
          >
            {submitting ? 'Creating Account...' : (loading ? 'Authenticating...' : (mode === 'login' ? 'Sign In' : 'Create Account'))}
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