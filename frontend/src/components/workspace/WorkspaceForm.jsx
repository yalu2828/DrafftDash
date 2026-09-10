import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createWorkspace } from '../../store/slices/workspaceSlice';
import { showNotification } from '../NotificationStack';

export default function WorkspaceForm({ onClose }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [capacityLimit, setCapacityLimit] = useState(10);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(createWorkspace({ name, description, capacityLimit: Number(capacityLimit) }));
    showNotification('Workspace created successfully.', 'success');
    if (onClose) onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
      <div style={{ background: '#ffffff', borderRadius: '16px', width: '100%', maxWidth: '480px', padding: '28px' }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 700 }}>New Workspace</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label htmlFor="ws-name" style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Name</label>
            <input id="ws-name" required value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>
          <div>
            <label htmlFor="ws-description" style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Description</label>
            <textarea id="ws-description" value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>
          <div>
            <label htmlFor="ws-capacity" style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Member Capacity (1 - 100)</label>
            <input id="ws-capacity" type="number" min="1" max="100" value={capacityLimit} onChange={(e) => setCapacityLimit(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={onClose} style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>Cancel</button>
            <button id="ws-submit" type="submit" style={{ padding: '8px 16px', borderRadius: '6px', background: '#4f46e5', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}>Create Workspace</button>
          </div>
        </form>
      </div>
    </div>
  );
}