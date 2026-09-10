// import React, { useState, useEffect, useRef } from 'react';
// import { NavLink, useNavigate, useLocation } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { logout } from '../../store/slices/authSlice';
// import { showNotification } from '../NotificationStack';
// import { 
//   Sun, 
//   Moon, 
//   Bell, 
//   ShieldCheck, 
//   LogOut, 
//   Menu, 
//   X,
//   FileText,
//   FolderKanban,
//   GitBranch,
//   Scale,
//   History,
//   CheckCircle2,
//   AlertTriangle
// } from 'lucide-react';

// const Navbar = ({ theme = 'dark', onToggleTheme, isLoginPage = false }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { token, username, role } = useSelector((state) => state.auth || {});
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [showNotifications, setShowNotifications] = useState(false);
//   const notifRef = useRef(null);

//   const isAuthPage = isLoginPage || location.pathname === '/login' || location.pathname === '/register';

//   const DEFAULT_NOTIFICATIONS = [
//     {
//       id: 1,
//       title: 'Document submitted',
//       description: 'Document "Zero-Trust Architecture Blueprint" submitted for review.',
//       time: '10m ago',
//       unread: true
//     },
//     {
//       id: 2,
//       title: 'Review approved',
//       description: 'Version v2 of "API Security Policy" has been approved.',
//       time: '35m ago',
//       unread: true
//     },
//     {
//       id: 3,
//       title: 'Review rejected',
//       description: 'Document "IAM Migration Plan" requires additional feedback.',
//       time: '2h ago',
//       unread: true
//     },
//     {
//       id: 4,
//       title: 'Workspace created',
//       description: 'New workspace "Core Engineering" initialized by Director.',
//       time: '5h ago',
//       unread: false
//     },
//     {
//       id: 5,
//       title: 'Version uploaded',
//       description: 'New draft version v3 committed with updated encryption specs.',
//       time: '1d ago',
//       unread: false
//     }
//   ];

//   const [notifications, setNotifications] = useState(() => {
//     try {
//       if (typeof window !== 'undefined' && window.localStorage) {
//         const saved = localStorage.getItem('draftdash_notifications');
//         if (saved) return JSON.parse(saved);
//       }
//     } catch (e) {}
//     return DEFAULT_NOTIFICATIONS;
//   });

//   useEffect(() => {
//     try {
//       if (typeof window !== 'undefined' && window.localStorage) {
//         localStorage.setItem('draftdash_notifications', JSON.stringify(notifications));
//       }
//     } catch (e) {}
//   }, [notifications]);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (notifRef.current && !notifRef.current.contains(event.target)) {
//         setShowNotifications(false);
//       }
//     };
//     if (showNotifications) {
//       document.addEventListener('mousedown', handleClickOutside);
//     }
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [showNotifications]);

//   const handleToggle = () => {
//     if (onToggleTheme) {
//       onToggleTheme();
//     } else {
//       const current = (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) || theme || 'dark';
//       const next = current === 'dark' ? 'light' : 'dark';
//       if (typeof document !== 'undefined') {
//         document.documentElement.setAttribute('data-theme', next);
//         if (document.body) {
//           document.body.className = `${next}-theme`;
//         }
//       }
//       try {
//         if (typeof window !== 'undefined' && window.localStorage) {
//           localStorage.setItem('theme', next);
//           localStorage.setItem('draftdash_theme', next);
//         }
//       } catch (e) {}
//     }
//   };

//   const handleLogout = () => {
//     dispatch(logout());
//     navigate('/login');
//   };

//   const unreadCount = notifications.filter((n) => n.unread).length;

//   const markAllAsRead = () => {
//     setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
//     showNotification('All notifications marked as read', 'success');
//   };

//   const triggerTestNotification = () => {
//     showNotification('System Check: All 30 services & security rules active!', 'success');
//   };

//   const isDirector = role === 'PROJECT_DIRECTOR';
//   const isCreator = role === 'CONTENT_CREATOR';
//   const isReviewer = role === 'QUALITY_REVIEWER';

//   return (
//     <header className="app-navbar">
//       <div className="navbar-container">
//         <div className="navbar-brand">
//           <NavLink to="/" className="brand-link">
//             <span className="brand-logo">DD</span>
//             <span className="brand-title">DraftDash</span>
//           </NavLink>
//           <div className="security-badge-chip">
//             <ShieldCheck size={13} />
//             <span>SOC-2 SECURE</span>
//           </div>
//         </div>

//         {!isAuthPage && (
//           <button
//             type="button"
//             className="mobile-menu-toggle"
//             onClick={() => setMobileMenuOpen((prev) => !prev)}
//             aria-label="Toggle navigation menu"
//           >
//             {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         )}

//         {!isAuthPage && (
//           <nav className={`navbar-links ${mobileMenuOpen ? 'mobile-open' : ''}`} aria-label="Main Navigation">
//             <NavLink
//               to="/"
//               end
//               className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               Home
//             </NavLink>

//             {(isDirector || isCreator) && (
//               <NavLink
//                 to="/workspaces"
//                 className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 Workspaces
//               </NavLink>
//             )}

//             <NavLink
//               to="/documents"
//               className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               Documents
//             </NavLink>

//             {(isDirector || isReviewer) && (
//               <NavLink
//                 to="/reviews"
//                 className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 Reviews
//               </NavLink>
//             )}

//             {isDirector && (
//               <NavLink
//                 to="/audit"
//                 className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 Audit Logs
//               </NavLink>
//             )}
//           </nav>
//         )}

//         <div className="navbar-actions">
//           {/* Theme Toggle Button */}
//           <button
//             type="button"
//             className="theme-toggle-btn"
//             onClick={handleToggle}
//             aria-label="Toggle dark/light theme"
//             title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
//           >
//             {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
//           </button>

//           {!isAuthPage && token && (
//             <div className="notification-dropdown-wrapper" ref={notifRef} style={{ position: 'relative' }}>
//               <button
//                 type="button"
//                 className={`theme-toggle-btn ${showNotifications ? 'active' : ''}`}
//                 aria-label="Notifications"
//                 title="System Notifications"
//                 onClick={() => setShowNotifications((prev) => !prev)}
//               >
//                 <Bell size={18} />
//                 {unreadCount > 0 && (
//                   <span className="notification-badge">{unreadCount}</span>
//                 )}
//               </button>

//               {showNotifications && (
//                 <div className="notification-dropdown">
//                   <div className="notification-dropdown-header">
//                     <div className="notification-dropdown-title">
//                       <Bell size={15} /> Security & System Alerts
//                     </div>
//                     {unreadCount > 0 && (
//                       <span className="badge-chip">{unreadCount} new</span>
//                     )}
//                   </div>

//                   <div className="notification-dropdown-list">
//                     {notifications.map((n) => (
//                       <div
//                         key={n.id}
//                         className={`notification-item ${n.unread ? 'unread' : ''}`}
//                         onClick={() => {
//                           setNotifications((prev) =>
//                             prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
//                           );
//                         }}
//                       >
//                         <div className="notification-item-icon">
//                           <ShieldCheck size={16} />
//                         </div>
//                         <div className="notification-item-content">
//                           <div className="notification-item-title">{n.title}</div>
//                           <div className="notification-item-desc">{n.description}</div>
//                           <div className="notification-item-time">{n.time}</div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   <div className="notification-dropdown-footer">
//                     <button
//                       type="button"
//                       className="notification-btn-link"
//                       onClick={triggerTestNotification}
//                     >
//                       Test Alert
//                     </button>
//                     {unreadCount > 0 && (
//                       <button
//                         type="button"
//                         className="notification-btn-link"
//                         onClick={markAllAsRead}
//                       >
//                         Mark All Read
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}

//           {!isAuthPage && token ? (
//             <div className="user-profile">
//               <span className="welcome-text">
//                 Welcome back, <strong>{username || 'User'}</strong>
//               </span>
//               {role && <span className="role-tag">{role}</span>}
//               <button
//                 type="button"
//                 className="btn-logout"
//                 onClick={handleLogout}
//               >
//                 <LogOut size={14} />
//                 Logout
//               </button>
//             </div>
//           ) : (
//             <NavLink to="/login" className="btn-login-nav">
//               Sign In
//             </NavLink>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;


import React from 'react';

const STATUS_CONFIG = {
  DRAFT: { label: 'Draft', color: 'hsl(38, 92%, 50%)' },
  IN_REVIEW: { label: 'In Review', color: 'hsl(215, 90%, 55%)' },
  APPROVED: { label: 'Approved', color: 'hsl(145, 65%, 45%)' },
  REJECTED: { label: 'Rejected', color: 'hsl(350, 80%, 55%)' },
  ARCHIVED: { label: 'Archived', color: 'hsl(210, 15%, 50%)' }
};

const StatusDistributionBar = ({ documents = [] }) => {
  const counts = {
    DRAFT: 0,
    IN_REVIEW: 0,
    APPROVED: 0,
    REJECTED: 0,
    ARCHIVED: 0
  };

  documents.forEach((d) => {
    if (counts[d.currentStatus] !== undefined) {
      counts[d.currentStatus] += 1;
    }
  });

  const total = documents.length || 1;

  return (
    <div className="status-distribution-widget">
      <div className="distribution-header">
        <h4>Document Status Distribution</h4>
        <span className="distribution-total">{documents.length} Total</span>
      </div>

      <div className="distribution-bar-track">
        {Object.entries(counts).map(([status, count]) => {
          const percent = (count / total) * 100;
          if (count === 0 && documents.length > 0) return null;
          return (
            <div
              key={status}
              className="distribution-bar-segment"
              style={{
                width: documents.length > 0 ? `${percent}%` : '20%',
                backgroundColor: STATUS_CONFIG[status].color
              }}
              title={`${STATUS_CONFIG[status].label}: ${count} (${percent.toFixed(1)}%)`}
            />
          );
        })}
      </div>

      <div className="distribution-legend">
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} className="legend-item">
            <span
              className="legend-dot"
              style={{ backgroundColor: STATUS_CONFIG[status].color }}
            />
            <span className="legend-label">{STATUS_CONFIG[status].label}:</span>
            <span className="legend-count">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusDistributionBar;