import React from 'react';

export default function GridCell({ x, y, z, filled = false, onClick, highlighted = false }) {
  return (
    <button
      type="button"
      onClick={() => onClick && onClick(x, y, z)}
      style={{
        width: '44px',
        height: '44px',
        borderRadius: '8px',
        border: filled ? '2px solid #2563eb' : highlighted ? '2px dashed #3b82f6' : '1px solid #cbd5e1',
        background: filled ? '#3b82f6' : highlighted ? '#eff6ff' : '#f8fafc',
        color: filled ? 'white' : '#64748b',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: filled ? '0 4px 8px rgba(59, 130, 246, 0.3)' : 'none',
        transition: 'all 0.15s ease'
      }}
    >
      {filled ? '🧊' : `${x+1},${y+1}`}
    </button>
  );
}
