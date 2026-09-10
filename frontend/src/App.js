// // import React, { useState, useEffect } from 'react';
// // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // import { useSelector } from 'react-redux';
// // import Navbar from './components/layout/Navbar';
// // import NotificationStack from './components/NotificationStack';
// // import Login from './components/Login';
// // import Dashboard from './components/dashboard/Dashboard';
// // import WorkspaceList from './components/workspace/WorkspaceList';
// // import WorkspaceDetail from './components/workspace/WorkspaceDetail';
// // import DocumentList from './components/document/DocumentList';
// // import DocumentEditor from './components/document/DocumentEditor';
// // import VersionList from './components/version/VersionList';
// // import ReviewList from './components/review/ReviewList';
// // import AuditLogList from './components/audit/AuditLogList';
// // import './App.css';

// // const App = () => {
// //   const { token } = useSelector((state) => state.auth || {});
// //   const [theme, setTheme] = useState(() => {
// //     try {
// //       if (typeof window !== 'undefined' && window.localStorage) {
// //         return localStorage.getItem('theme') || localStorage.getItem('draftdash_theme') || 'dark';
// //       }
// //     } catch (e) {}
// //     return 'dark';
// //   });

// //   useEffect(() => {
// //     try {
// //       if (typeof document !== 'undefined') {
// //         document.documentElement.setAttribute('data-theme', theme);
// //         if (document.body) {
// //           document.body.className = `${theme}-theme`;
// //         }
// //       }
// //       if (typeof window !== 'undefined' && window.localStorage) {
// //         localStorage.setItem('theme', theme);
// //         localStorage.setItem('draftdash_theme', theme);
// //       }
// //     } catch (e) {}
// //   }, [theme]);

// //   const toggleTheme = () => {
// //     setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
// //   };

// //   return (
// //     <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
// //       <div className="app-root" data-theme={theme}>
// //         {/* Animated Cybersecurity Background Grid & Glowing Blobs */}
// //         <div className="cyber-background-grid" aria-hidden="true">
// //           <div className="cyber-glow-blob blob-1" />
// //           <div className="cyber-glow-blob blob-2" />
// //           <div className="cyber-glow-blob blob-3" />
// //           <div className="cyber-scanline" />
// //           <div className="cyber-grid-overlay" />
// //         </div>

// //         <NotificationStack />
// //         <Navbar theme={theme} onToggleTheme={toggleTheme} isLoginPage={!token} />

// //         <main className="main-content-area">
// //           {!token ? (
// //             <Routes>
// //               <Route path="*" element={<Login />} />
// //             </Routes>
// //           ) : (
// //             <Routes>
// //               <Route path="/" element={<Dashboard />} />
// //               <Route path="/workspaces" element={<WorkspaceList />} />
// //               <Route path="/workspaces/:id" element={<WorkspaceDetail />} />
// //               <Route path="/documents" element={<DocumentList />} />
// //               <Route path="/documents/:id/edit" element={<DocumentEditor />} />
// //               <Route path="/versions" element={<VersionList />} />
// //               <Route path="/reviews" element={<ReviewList />} />
// //               <Route path="/audit" element={<AuditLogList />} />
// //               <Route path="*" element={<Navigate to="/" replace />} />
// //             </Routes>
// //           )}
// //         </main>
// //       </div>
// //     </BrowserRouter>
// //   );
// // };

// // export default App;

// import React, { useEffect, useState } from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import Navbar from './components/layout/Navbar';
// import NotificationStack from './components/NotificationStack';
// import Login from './components/Login';
// import Dashboard from './components/dashboard/Dashboard';
// import WorkspaceList from './components/workspace/WorkspaceList';
// import WorkspaceDetail from './components/workspace/WorkspaceDetail';
// import DocumentList from './components/document/DocumentList';
// import DocumentEditor from './components/document/DocumentEditor';
// import VersionList from './components/version/VersionList';
// import ReviewList from './components/review/ReviewList';
// import AuditLogList from './components/audit/AuditLogList';
// import './App.css';

// const App = () => {
//   const { token } = useSelector((state) => state.auth || {});
//   const [theme, setTheme] = useState(() => {
//     return (typeof window !== 'undefined' && localStorage.getItem('theme')) || 'dark';
//   });

//   useEffect(() => {
//     document.documentElement.setAttribute('data-theme', theme);
//     if (typeof document !== 'undefined' && document.body) {
//       document.body.className = `${theme}-theme`;
//     }
//     localStorage.setItem('theme', theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
//   };

//   return (
//     <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
//       <div className="app-root" data-theme={theme}>
//         {/* Animated Cybersecurity Background Grid & Glowing Blobs */}
//         <div className="cyber-background-grid" aria-hidden="true">
//           <div className="cyber-glow-blob blob-1" />
//           <div className="cyber-glow-blob blob-2" />
//           <div className="cyber-glow-blob blob-3" />
//           <div className="cyber-scanline" />
//           <div className="cyber-grid-overlay" />
//         </div>

//         <NotificationStack />
//         <Navbar theme={theme} onToggleTheme={toggleTheme} isLoginPage={!token} />

//         <main className="main-content-area">
//           {!token ? (
//             <Routes>
//               <Route path="*" element={<Login />} />
//             </Routes>
//           ) : (
//             <Routes>
//               <Route path="/" element={<Dashboard />} />
//               <Route path="/workspaces" element={<WorkspaceList />} />
//               <Route path="/workspaces/:id" element={<WorkspaceDetail />} />
//               <Route path="/documents" element={<DocumentList />} />
//               <Route path="/documents/:id/edit" element={<DocumentEditor />} />
//               <Route path="/versions" element={<VersionList />} />
//               <Route path="/reviews" element={<ReviewList />} />
//               <Route path="/audit" element={<AuditLogList />} />
//               <Route path="*" element={<Navigate to="/" replace />} />
//             </Routes>
//           )}
//         </main>
//       </div>
//     </BrowserRouter>
//   );
// };

// export default App;

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);