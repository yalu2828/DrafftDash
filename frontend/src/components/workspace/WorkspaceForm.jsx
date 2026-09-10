import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createWorkspace } from '../../store/slices/workspaceSlice';
import { showNotification } from '../NotificationStack';

export default function WorkspaceForm({ onClose }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [capacityLimit, setCapacityLimit] = useState(10);
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await dispatch(createWorkspace({ name, description, capacityLimit: Number(capacityLimit) }));
    setSubmitting(false);

    if (!res?.error) {
      showNotification('Workspace created successfully.', 'success');
      if (onClose) onClose();
    } else {
      showNotification(res.payload || 'Failed to create workspace.', 'error');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(3, 7, 18, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
    >
      <div
        className="themed-card modal-container"
        style={{
          background: 'var(--card-bg, #0f172a)',
          color: 'var(--text-primary, #f8fafc)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '500px',
          padding: '28px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
          border: '1px solid var(--border-color, #1e293b)',
          transition: 'background-color 0.2s ease, color 0.2s ease',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: 'var(--text-primary, #f8fafc)' }}>
              New Workspace
            </h2>
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: 'var(--text-secondary, #94a3b8)' }}>
              Create an isolated project workspace for documents and version reviews.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              color: 'var(--text-secondary, #94a3b8)',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="ws-name"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary, #cbd5e1)', marginBottom: '6px' }}
            >
              Name
            </label>
            <input
              id="ws-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Core Infrastructure & Security"
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid var(--input-border, #334155)',
                background: 'var(--input-bg, #0b0f19)',
                color: 'var(--text-primary, #f8fafc)',
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>

          <div>
            <label
              htmlFor="ws-description"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary, #cbd5e1)', marginBottom: '6px' }}
            >
              Description
            </label>
            <textarea
              id="ws-description"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add summary details regarding this workspace's purpose and documents..."
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid var(--input-border, #334155)',
                background: 'var(--input-bg, #0b0f19)',
                color: 'var(--text-primary, #f8fafc)',
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <label
              htmlFor="ws-capacity"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary, #cbd5e1)', marginBottom: '6px' }}
            >
              Member Capacity (1 - 100)
            </label>
            <input
              id="ws-capacity"
              type="number"
              min="1"
              max="100"
              required
              value={capacityLimit}
              onChange={(e) => setCapacityLimit(e.target.value)}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid var(--input-border, #334155)',
                background: 'var(--input-bg, #0b0f19)',
                color: 'var(--text-primary, #f8fafc)',
                fontSize: '14px',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid var(--border-color, #334155)',
                background: 'var(--card-subtle, #1e293b)',
                color: 'var(--text-primary, #f8fafc)',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              id="ws-submit"
              type="submit"
              disabled={submitting}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                background: '#4f46e5',
                color: '#ffffff',
                border: 'none',
                fontSize: '14px',
                fontWeight: 600,
                cursor: submitting ? 'not-allowed' : 'pointer',
              }}
            >
              {submitting ? 'Creating...' : 'Create Workspace'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}