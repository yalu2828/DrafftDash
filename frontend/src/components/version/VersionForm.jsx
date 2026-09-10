import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { saveVersion } from '../../store/slices/versionSlice';
import { showNotification } from '../NotificationStack';

export default function VersionForm({ docId, onClose }) {
  const [contentDelta, setContentDelta] = useState('');
  const [commitMessage, setCommitMessage] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(saveVersion({ documentId: Number(docId), contentDelta, commitMessage }));
    if (!res.error) {
      showNotification(`Saved version v${res.payload.versionNumber}`, 'success');
      if (onClose) onClose();
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <div style={{ background: '#fff', borderRadius: '16px', width: '100%', maxWidth: '600px', padding: '28px' }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 700 }}>Commit New Version</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label htmlFor="version-content" style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Version Content</label>
            <textarea id="version-content" required rows="8" value={contentDelta} onChange={(e) => setContentDelta(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>
          <div>
            <label htmlFor="version-commit" style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Commit Message (Max 500 chars)</label>
            <input id="version-commit" maxLength="500" value={commitMessage} onChange={(e) => setCommitMessage(e.target.value)} placeholder="e.g. Added section 4 API endpoints" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button type="button" onClick={onClose} style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>Cancel</button>
            <button id="version-submit" type="submit" style={{ padding: '8px 16px', borderRadius: '6px', background: '#4f46e5', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}>Commit Version</button>
          </div>
        </form>
      </div>
    </div>
  );
}