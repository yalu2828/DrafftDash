import React from 'react';

export default function SearchFilterBar({
  searchValue = '',
  onSearchChange,
  statusValue = '',
  onStatusChange,
  onClear,
}) {
  const isFiltered = Boolean(searchValue || (statusValue && statusValue !== ''));

  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', margin: '16px 0' }}>
      <input
        id="search-filter-input"
        type="text"
        placeholder="Search by document title"
        value={searchValue || ''}
        onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        style={{
          flex: 1,
          padding: '10px 14px',
          borderRadius: '8px',
          border: '1px solid #334155',
          background: '#0f172a',
          color: '#f8fafc',
          fontSize: '14px',
          boxSizing: 'border-box',
          outline: 'none',
        }}
      />
      <select
        id="search-filter-status"
        value={statusValue || ''}
        onChange={(e) => onStatusChange && onStatusChange(e.target.value)}
        style={{
          padding: '10px 14px',
          borderRadius: '8px',
          border: '1px solid #334155',
          background: '#0f172a',
          color: '#f8fafc',
          fontSize: '14px',
          outline: 'none',
        }}
      >
        <option value="">All Statuses</option>
        <option value="DRAFT">DRAFT</option>
        <option value="IN_REVIEW">IN_REVIEW</option>
        <option value="APPROVED">APPROVED</option>
        <option value="REJECTED">REJECTED</option>
        <option value="ARCHIVED">ARCHIVED</option>
      </select>
      {isFiltered && onClear && (
        <button
          id="search-filter-clear"
          type="button"
          onClick={onClear}
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid #334155',
            background: '#1e293b',
            color: '#f8fafc',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Clear
        </button>
      )}
    </div>
  );
}