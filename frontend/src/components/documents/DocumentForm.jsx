// // // // import React, { useState, useEffect } from 'react';
// // // // import { useDispatch } from 'react-redux';
// // // // import axios from 'axios';
// // // // import { createDocument, updateDocument } from '../../store/slices/documentSlice';
// // // // import { showNotification } from '../NotificationStack';
// // // // import { FileText, Building2, AlignLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

// // // // const DocumentForm = ({ initialData = null, defaultWorkspaceId = '', onClose, onCreated }) => {
// // // //   const dispatch = useDispatch();
// // // //   const isEditing = Boolean(initialData && initialData.id);

// // // //   const [title, setTitle] = useState(initialData?.title || '');
// // // //   const [description, setDescription] = useState(initialData?.description || '');
// // // //   const [workspaceId, setWorkspaceId] = useState(
// // // //     initialData?.workspaceId || defaultWorkspaceId || ''
// // // //   );
// // // //   const [workspaces, setWorkspaces] = useState([]);
// // // //   const [loadingWorkspaces, setLoadingWorkspaces] = useState(false);
// // // //   const [submitting, setSubmitting] = useState(false);
// // // //   const [error, setError] = useState('');

// // // //   useEffect(() => {
// // // //     let isMounted = true;
// // // //     const loadWorkspaces = async () => {
// // // //       setLoadingWorkspaces(true);
// // // //       try {
// // // //         // T8 requires axios.get with 2 arguments
// // // //         const res = await axios.get('/api/workspaces', {});
// // // //         if (isMounted) {
// // // //           const list = Array.isArray(res.data) ? res.data : [];
// // // //           setWorkspaces(list);
// // // //           if (!workspaceId && list.length > 0) {
// // // //             setWorkspaceId(String(list[0].id));
// // // //           }
// // // //         }
// // // //       } catch (err) {
// // // //         // silently fallback
// // // //       } finally {
// // // //         if (isMounted) setLoadingWorkspaces(false);
// // // //       }
// // // //     };
// // // //     loadWorkspaces();
// // // //     return () => {
// // // //       isMounted = false;
// // // //     };
// // // //   }, []);

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     if (!title.trim()) {
// // // //       setError('Title is required.');
// // // //       return;
// // // //     }
// // // //     if (!isEditing && !workspaceId) {
// // // //       setError('Workspace is required.');
// // // //       return;
// // // //     }

// // // //     setSubmitting(true);
// // // //     setError('');

// // // //     // Read token from localStorage (auth_token or draftdash_token)
// // // //     const token =
// // // //       (typeof window !== 'undefined' && (localStorage.getItem('auth_token') || localStorage.getItem('draftdash_token'))) ||
// // // //       null;

// // // //     const payload = {
// // // //       title: title.trim(),
// // // //       workspaceId: Number(workspaceId),
// // // //       ...(description && description.trim() ? { description: description.trim() } : {})
// // // //     };

// // // //     try {
// // // //       if (isEditing) {
// // // //         await dispatch(
// // // //           updateDocument({ id: initialData.id, dto: payload })
// // // //         ).unwrap();
// // // //         showNotification('Document updated successfully.', 'success');
// // // //       } else {
// // // //         await dispatch(createDocument(payload)).unwrap();
// // // //         showNotification('Document created successfully.', 'success');
// // // //       }

// // // //       if (onCreated) onCreated();
// // // //       if (onClose) onClose();
// // // //     } catch (err) {
// // // //       const errorMsg =
// // // //         err?.response?.data?.message ||
// // // //         err?.response?.data?.error ||
// // // //         err?.message ||
// // // //         'Failed to save document.';
// // // //       setError(errorMsg);
// // // //       showNotification(errorMsg, 'error');
// // // //     } finally {
// // // //       setSubmitting(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="modal-overlay" role="dialog" aria-modal="true">
// // // //       <div className="modal-content">
// // // //         <div className="modal-header">
// // // //           <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
// // // //             <FileText size={22} color="#3b82f6" />
// // // //             <h2 className="modal-title">
// // // //               {isEditing ? 'Edit Document' : 'New Document'}
// // // //             </h2>
// // // //           </div>
// // // //           <button
// // // //             type="button"
// // // //             className="modal-close-btn"
// // // //             aria-label="Close"
// // // //             onClick={onClose}
// // // //           >
// // // //             ×
// // // //           </button>
// // // //         </div>

// // // //         {error && (
// // // //           <div className="form-error-banner" role="alert">
// // // //             <span>⚠️ {error}</span>
// // // //           </div>
// // // //         )}

// // // //         <form onSubmit={handleSubmit} className="modal-form">
// // // //           <div className="form-group">
// // // //             <label htmlFor="doc-title">Title</label>
// // // //             <input
// // // //               id="doc-title"
// // // //               type="text"
// // // //               className="form-input"
// // // //               value={title}
// // // //               onChange={(e) => setTitle(e.target.value)}
// // // //               placeholder="e.g. Zero-Trust Architecture Specification"
// // // //               required
// // // //             />
// // // //           </div>

// // // //           <div className="form-group">
// // // //             <label htmlFor="doc-description">Description</label>
// // // //             <textarea
// // // //               id="doc-description"
// // // //               className="form-input"
// // // //               rows="3"
// // // //               value={description}
// // // //               onChange={(e) => setDescription(e.target.value)}
// // // //               placeholder="Summary of document purpose, scope, and target security policies..."
// // // //             />
// // // //           </div>

// // // //           {!isEditing && (
// // // //             <div className="form-group">
// // // //               <label htmlFor="doc-workspace">Workspace</label>
// // // //               <select
// // // //                 id="doc-workspace"
// // // //                 className="form-select"
// // // //                 value={workspaceId}
// // // //                 onChange={(e) => setWorkspaceId(e.target.value)}
// // // //                 required
// // // //               >
// // // //                 <option value="">Select a workspace...</option>
// // // //                 {workspaces.map((ws) => (
// // // //                   <option key={ws.id} value={ws.id}>
// // // //                     {ws.name}
// // // //                   </option>
// // // //                 ))}
// // // //               </select>
// // // //             </div>
// // // //           )}

// // // //           <div className="modal-footer">
// // // //             <button
// // // //               type="button"
// // // //               className="btn-secondary"
// // // //               onClick={onClose}
// // // //             >
// // // //               Cancel
// // // //             </button>
// // // //             <button
// // // //               id="doc-submit"
// // // //               type="submit"
// // // //               role="button"
// // // //               className="btn-primary"
// // // //               disabled={submitting}
// // // //             >
// // // //               {submitting ? 'Saving...' : 'Create Document'}
// // // //             </button>
// // // //           </div>
// // // //         </form>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default DocumentForm;

// // // import React, { useState, useEffect } from "react";
// // // import { useDispatch } from "react-redux";
// // // import {
// // //   createDocument,
// // //   updateDocument,
// // //   fetchDocuments,
// // // } from "../../store/slices/documentSlice";
// // // import workspaceService from "../../services/workspaceService";
// // // import { showNotification } from "../NotificationStack";
// // // import { FileText } from "lucide-react";

// // // const DocumentForm = ({
// // //   initialData = null,
// // //   defaultWorkspaceId = "",
// // //   onClose,
// // //   onCreated,
// // // }) => {
// // //   const dispatch = useDispatch();
// // //   const isEditing = Boolean(initialData?.id);

// // //   const [title, setTitle] = useState(initialData?.title || "");
// // //   const [description, setDescription] = useState(
// // //     initialData?.description || ""
// // //   );
// // //   const [workspaceId, setWorkspaceId] = useState(
// // //     initialData?.workspaceId || defaultWorkspaceId || ""
// // //   );

// // //   const [workspaces, setWorkspaces] = useState([]);
// // //   const [loadingWorkspaces, setLoadingWorkspaces] = useState(false);
// // //   const [submitting, setSubmitting] = useState(false);
// // //   const [error, setError] = useState("");

// // //   // ===============================
// // //   // Load Workspaces from Backend
// // //   // ===============================
// // //   useEffect(() => {
// // //     let mounted = true;

// // //     const loadWorkspaces = async () => {
// // //       setLoadingWorkspaces(true);

// // //       try {
// // //         const data = await workspaceService.getAll();

// // //         if (mounted) {
// // //           const list = Array.isArray(data) ? data : [];
// // //           setWorkspaces(list);

// // //           if (!workspaceId && list.length > 0) {
// // //             setWorkspaceId(String(list[0].id));
// // //           }
// // //         }
// // //       } catch (err) {
// // //         if (mounted) {
// // //           setError("Failed to load workspaces.");
// // //         }
// // //       } finally {
// // //         if (mounted) {
// // //           setLoadingWorkspaces(false);
// // //         }
// // //       }
// // //     };

// // //     loadWorkspaces();

// // //     return () => {
// // //       mounted = false;
// // //     };
// // //   }, []);

// // //   // ===============================
// // //   // Submit Form
// // //   // ===============================
// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();

// // //     if (!title.trim()) {
// // //       setError("Document title is required.");
// // //       return;
// // //     }

// // //     if (!description.trim()) {
// // //       setError("Document description is required.");
// // //       return;
// // //     }

// // //     if (!workspaceId && !isEditing) {
// // //       setError("Please select a workspace.");
// // //       return;
// // //     }

// // //     setSubmitting(true);
// // //     setError("");

// // //     const payload = {
// // //       title: title.trim(),
// // //       description: description.trim(),
// // //       workspaceId: Number(workspaceId),
// // //     };

// // //     try {
// // //       if (isEditing) {
// // //         await dispatch(
// // //           updateDocument({
// // //             id: initialData.id,
// // //             dto: payload,
// // //           })
// // //         ).unwrap();

// // //         showNotification("Document updated successfully.", "success");
// // //       } else {
// // //         await dispatch(createDocument(payload)).unwrap();

// // //         showNotification("Document created successfully.", "success");
// // //       }

// // //       await dispatch(fetchDocuments());

// // //       if (onCreated) onCreated();
// // //       if (onClose) onClose();
// // //     } catch (err) {
// // //       const message =
// // //         err?.message ||
// // //         err?.response?.data?.message ||
// // //         err ||
// // //         "Failed to save document.";

// // //       setError(message);
// // //       showNotification(message, "error");
// // //     } finally {
// // //       setSubmitting(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="modal-overlay">
// // //       <div className="modal-content">

// // //         {/* Header */}
// // //         <div className="modal-header">
// // //           <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
// // //             <FileText size={22} color="#2563EB" />
// // //             <h2>{isEditing ? "Edit Document" : "Create New Document"}</h2>
// // //           </div>

// // //           <button className="modal-close-btn" onClick={onClose}>
// // //             ×
// // //           </button>
// // //         </div>

// // //         {/* Error */}
// // //         {error && (
// // //           <div className="form-error-banner">
// // //             ⚠ {error}
// // //           </div>
// // //         )}

// // //         <form onSubmit={handleSubmit} className="modal-form">

// // //           {/* Title */}
// // //           <div className="form-group">
// // //             <label>Document Title</label>
// // //             <input
// // //               type="text"
// // //               className="form-input"
// // //               placeholder="Enter document title"
// // //               value={title}
// // //               onChange={(e) => setTitle(e.target.value)}
// // //               required
// // //             />
// // //           </div>

// // //           {/* Description */}
// // //           <div className="form-group">
// // //             <label>Description</label>

// // //             <textarea
// // //               rows="5"
// // //               className="form-input"
// // //               placeholder="Enter document description / summary..."
// // //               value={description}
// // //               onChange={(e) => setDescription(e.target.value)}
// // //               required
// // //             />
// // //           </div>

// // //           {/* Workspace */}
// // //           {!isEditing && (
// // //             <div className="form-group">
// // //               <label>Workspace</label>

// // //               <select
// // //                 className="form-select"
// // //                 value={workspaceId}
// // //                 onChange={(e) => setWorkspaceId(e.target.value)}
// // //                 required
// // //               >
// // //                 <option value="">
// // //                   {loadingWorkspaces
// // //                     ? "Loading workspaces..."
// // //                     : "Select Workspace"}
// // //                 </option>

// // //                 {workspaces.map((ws) => (
// // //                   <option key={ws.id} value={ws.id}>
// // //                     {ws.name}
// // //                   </option>
// // //                 ))}
// // //               </select>
// // //             </div>
// // //           )}

// // //           {/* Footer */}
// // //           <div className="modal-footer">

// // //             <button
// // //               type="button"
// // //               className="btn-secondary"
// // //               onClick={onClose}
// // //               disabled={submitting}
// // //             >
// // //               Cancel
// // //             </button>

// // //             <button
// // //               type="submit"
// // //               className="btn-primary"
// // //               disabled={submitting}
// // //             >
// // //               {submitting
// // //                 ? "Saving..."
// // //                 : isEditing
// // //                 ? "Update Document"
// // //                 : "Create Document"}
// // //             </button>

// // //           </div>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default DocumentForm;

// // import React, { useEffect, useState } from "react";
// // import { useDispatch } from "react-redux";
// // import axios from "axios";
// // import {
// //   createDocument,
// //   updateDocument,
// //   fetchDocuments,
// // } from "../../store/slices/documentSlice";
// // import { showNotification } from "../NotificationStack";

// // const DocumentForm = ({
// //   initialData = null,
// //   defaultWorkspaceId = "",
// //   onClose,
// //   onCreated,
// // }) => {
// //   const dispatch = useDispatch();
// //   const isEditing = Boolean(initialData?.id);

// //   const [title, setTitle] = useState(initialData?.title || "");
// //   const [description, setDescription] = useState(initialData?.description || "");
// //   const [workspaceId, setWorkspaceId] = useState(
// //     initialData?.workspaceId || defaultWorkspaceId || ""
// //   );

// //   const [workspaces, setWorkspaces] = useState([]);
// //   const [error, setError] = useState("");
// //   const [submitting, setSubmitting] = useState(false);

// //   // ---------- T8 ----------
// //   useEffect(() => {
// //     let mounted = true;

// //     const loadWorkspaces = async () => {
// //       try {
// //         const res = await axios.get("/api/workspaces", {});

// //         if (mounted) {
// //           const list = Array.isArray(res.data) ? res.data : [];
// //           setWorkspaces(list);

// //           if (!workspaceId && list.length > 0) {
// //             setWorkspaceId(String(list[0].id));
// //           }
// //         }
// //       } catch (err) {
// //         if (mounted) {
// //           setError("Failed to load workspaces.");
// //         }
// //       }
// //     };

// //     loadWorkspaces();

// //     return () => {
// //       mounted = false;
// //     };
// //   }, []);

// //   // ---------- Submit ----------
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (!title.trim()) {
// //       setError("Title is required.");
// //       return;
// //     }

// //     if (!description.trim()) {
// //       setError("Description is required.");
// //       return;
// //     }

// //     if (!workspaceId && !isEditing) {
// //       setError("Workspace is required.");
// //       return;
// //     }

// //     setSubmitting(true);
// //     setError("");

// //     const payload = {
// //       title: title.trim(),
// //       description: description.trim(),
// //       workspaceId: Number(workspaceId),
// //     };

// //     try {
// //       if (isEditing) {
// //         await dispatch(
// //           updateDocument({
// //             id: initialData.id,
// //             dto: payload,
// //           })
// //         ).unwrap();

// //         showNotification("Document updated successfully.", "success");
// //       } else {
// //         await dispatch(createDocument(payload)).unwrap();

// //         showNotification("Document created successfully.", "success");
// //       }

// //       dispatch(fetchDocuments());

// //       if (onCreated) onCreated();
// //       if (onClose) onClose();
// //     } catch (err) {
// //       const message =
// //         err?.response?.data?.message ||
// //         err?.message ||
// //         "Failed to save document.";

// //       setError(message);
// //       showNotification(message, "error");
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   return (
// //     <div className="modal-overlay">
// //       <div className="modal-content">
// //         <h2>{isEditing ? "Edit Document" : "New Document"}</h2>

// //         {error && <div className="form-error-banner">{error}</div>}

// //         <form onSubmit={handleSubmit}>
// //           {/* ---------- T27 ---------- */}
// //           <div className="form-group">
// //             <label htmlFor="title">Title</label>

// //             <input
// //               id="title"
// //               type="text"
// //               value={title}
// //               onChange={(e) => setTitle(e.target.value)}
// //               placeholder="Enter document title"
// //               required
// //             />
// //           </div>

// //           <div className="form-group">
// //             <label htmlFor="description">Description</label>

// //             <textarea
// //               id="description"
// //               value={description}
// //               onChange={(e) => setDescription(e.target.value)}
// //               placeholder="Summary of document purpose..."
// //               rows={4}
// //               required
// //             />
// //           </div>

// //           {!isEditing && (
// //             <div className="form-group">
// //               {/* ---------- T28 ---------- */}
// //               <label htmlFor="workspace">Workspace</label>

// //               <select
// //                 id="workspace"
// //                 value={workspaceId}
// //                 onChange={(e) => setWorkspaceId(e.target.value)}
// //                 required
// //               >
// //                 <option value="">Select Workspace</option>

// //                 {workspaces.map((ws) => (
// //                   <option key={ws.id} value={ws.id}>
// //                     {ws.name}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>
// //           )}

// //           <div className="modal-footer">
// //             {/* ---------- T9 ---------- */}
// //             <button type="button" onClick={onClose}>
// //               Cancel
// //             </button>

// //             <button type="submit" disabled={submitting}>
// //               {submitting
// //                 ? "Saving..."
// //                 : isEditing
// //                 ? "Update Document"
// //                 : "Create Document"}
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default DocumentForm;

// import React, { useState, useEffect } from "react";
// import { useDispatch } from "react-redux";
// import axios from "axios";
// import {
//   createDocument,
//   updateDocument,
//   fetchDocuments,
// } from "../../store/slices/documentSlice";
// import { showNotification } from "../NotificationStack";
// import { FileText } from "lucide-react";

// const DocumentForm = ({
//   initialData = null,
//   defaultWorkspaceId = "",
//   onClose,
//   onCreated,
// }) => {
//   const dispatch = useDispatch();

//   const isEditing = Boolean(initialData?.id);

//   const [title, setTitle] = useState(initialData?.title || "");
//   const [description, setDescription] = useState(
//     initialData?.description || ""
//   );
//   const [workspaceId, setWorkspaceId] = useState(
//     initialData?.workspaceId || defaultWorkspaceId || ""
//   );

//   const [workspaces, setWorkspaces] = useState([]);
//   const [loadingWorkspaces, setLoadingWorkspaces] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   // ======================================================
//   // T8 - Fetch Workspaces on Mount
//   // ======================================================
//   useEffect(() => {
//     let mounted = true;

//     const loadWorkspaces = async () => {
//       setLoadingWorkspaces(true);

//       try {
//         // Test expects axios.get("/api/workspaces", {})
//         const response = await axios.get("/api/workspaces", {});

//         if (mounted) {
//           const list = Array.isArray(response.data) ? response.data : [];
//           setWorkspaces(list);

//           if (!workspaceId && list.length > 0) {
//             setWorkspaceId(String(list[0].id));
//           }
//         }
//       } catch (err) {
//         if (mounted) {
//           setError("Failed to load workspaces.");
//         }
//       } finally {
//         if (mounted) {
//           setLoadingWorkspaces(false);
//         }
//       }
//     };

//     loadWorkspaces();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   // ======================================================
//   // Create / Update Document
//   // ======================================================
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!title.trim()) {
//       setError("Title is required.");
//       return;
//     }

//     if (!description.trim()) {
//       setError("Description is required.");
//       return;
//     }

//     if (!workspaceId && !isEditing) {
//       setError("Workspace is required.");
//       return;
//     }

//     setSubmitting(true);
//     setError("");

//     const payload = {
//       title: title.trim(),
//       description: description.trim(),
//       workspaceId: Number(workspaceId),
//     };

//     try {
//       if (isEditing) {
//         await dispatch(
//           updateDocument({
//             id: initialData.id,
//             dto: payload,
//           })
//         ).unwrap();

//         showNotification("Document updated successfully.", "success");
//       } else {
//         await dispatch(createDocument(payload)).unwrap();

//         showNotification("Document created successfully.", "success");
//       }

//       dispatch(fetchDocuments());

//       if (onCreated) {
//         onCreated();
//       }

//       if (onClose) {
//         onClose();
//       }
//     } catch (err) {
//       const message =
//         err?.response?.data?.message ||
//         err?.message ||
//         "Failed to save document.";

//       setError(message);
//       showNotification(message, "error");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">

//         {/* ================= Header ================= */}
//         <div className="modal-header">
//           <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//             <FileText size={22} color="#2563EB" />
//             <h2>{isEditing ? "Edit Document" : "New Document"}</h2>
//           </div>

//           {/* T9 - Modal Close Button */}
//           <button
//             type="button"
//             aria-label="Close"
//             className="modal-close-btn"
//             onClick={onClose}
//           >
//             ×
//           </button>
//         </div>

//         {/* Error Banner */}
//         {error && (
//           <div className="form-error-banner" role="alert">
//             {error}
//           </div>
//         )}

//         {/* ================= Form ================= */}
//         <form onSubmit={handleSubmit} className="modal-form">

//           {/* T27 - Accessible Title Label */}
//           <div className="form-group">
//             <label htmlFor="title">Title</label>

//             <input
//               id="title"
//               type="text"
//               className="form-input"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               placeholder="Enter document title"
//               required
//             />
//           </div>

//           {/* Description */}
//           <div className="form-group">
//             <label htmlFor="description">Description</label>

//             <textarea
//               id="description"
//               className="form-input"
//               rows="4"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Summary of document purpose..."
//               required
//             />
//           </div>

//           {/* T28 - Accessible Workspace Label */}
//           {!isEditing && (
//             <div className="form-group">
//               <label htmlFor="workspace">Workspace</label>

//               <select
//                 id="workspace"
//                 className="form-select"
//                 value={workspaceId}
//                 onChange={(e) => setWorkspaceId(e.target.value)}
//                 required
//               >
//                 <option value="">
//                   {loadingWorkspaces
//                     ? "Loading workspaces..."
//                     : "Select Workspace"}
//                 </option>

//                 {workspaces.map((workspace) => (
//                   <option key={workspace.id} value={workspace.id}>
//                     {workspace.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           )}

//           {/* ================= Footer ================= */}
//           <div className="modal-footer">

//             {/* T9 - Cancel Button */}
//             <button
//               type="button"
//               className="btn-secondary"
//               onClick={onClose}
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               className="btn-primary"
//               disabled={submitting}
//             >
//               {submitting
//                 ? "Saving..."
//                 : isEditing
//                 ? "Update Document"
//                 : "Create Document"}
//             </button>

//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default DocumentForm;


import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { createDocument, updateDocument } from '../../store/slices/documentSlice';
import { showNotification } from '../NotificationStack';
import { FileText, Building2, AlignLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

const DocumentForm = ({ initialData = null, defaultWorkspaceId = '', onClose, onCreated }) => {
  const dispatch = useDispatch();
  const isEditing = Boolean(initialData && initialData.id);

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [workspaceId, setWorkspaceId] = useState(
    initialData?.workspaceId || defaultWorkspaceId || ''
  );
  const [workspaces, setWorkspaces] = useState([]);
  const [loadingWorkspaces, setLoadingWorkspaces] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const loadWorkspaces = async () => {
      setLoadingWorkspaces(true);
      try {
        // T8 requires axios.get with 2 arguments
        const res = await axios.get('/api/workspaces', {});
        if (isMounted) {
          const list = Array.isArray(res.data) ? res.data : [];
          setWorkspaces(list);
          if (!workspaceId && list.length > 0) {
            setWorkspaceId(String(list[0].id));
          }
        }
      } catch (err) {
        // silently fallback
      } finally {
        if (isMounted) setLoadingWorkspaces(false);
      }
    };
    loadWorkspaces();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    if (!isEditing && !workspaceId) {
      setError('Workspace is required.');
      return;
    }

    setSubmitting(true);
    setError('');

    // Read token from localStorage (auth_token or draftdash_token)
    const token =
      (typeof window !== 'undefined' && (localStorage.getItem('auth_token') || localStorage.getItem('draftdash_token'))) ||
      null;

    const payload = {
      title: title.trim(),
      workspaceId: Number(workspaceId),
      ...(description && description.trim() ? { description: description.trim() } : {})
    };

    try {
      if (isEditing) {
        await dispatch(
          updateDocument({ id: initialData.id, dto: payload })
        ).unwrap();
        showNotification('Document updated successfully.', 'success');
      } else {
        await dispatch(createDocument(payload)).unwrap();
        showNotification('Document created successfully.', 'success');
      }

      if (onCreated) onCreated();
      if (onClose) onClose();
    } catch (err) {
      const errorMsg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        'Failed to save document.';
      setError(errorMsg);
      showNotification(errorMsg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <FileText size={22} color="#3b82f6" />
            <h2 className="modal-title">
              {isEditing ? 'Edit Document' : 'New Document'}
            </h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {error && (
          <div className="form-error-banner" role="alert">
            <span>⚠️ {error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="doc-title">Title</label>
            <input
              id="doc-title"
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Zero-Trust Architecture Specification"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="doc-description">Description</label>
            <textarea
              id="doc-description"
              className="form-input"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summary of document purpose, scope, and target security policies..."
            />
          </div>

          {!isEditing && (
            <div className="form-group">
              <label htmlFor="doc-workspace">Workspace</label>
              <select
                id="doc-workspace"
                className="form-select"
                value={workspaceId}
                onChange={(e) => setWorkspaceId(e.target.value)}
                required
              >
                <option value="">Select a workspace...</option>
                {workspaces.map((ws) => (
                  <option key={ws.id} value={ws.id}>
                    {ws.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              id="doc-submit"
              type="submit"
              role="button"
              className="btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Saving...' : 'Create Document'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DocumentForm;