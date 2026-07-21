import React from 'react';

export default function HintOverlay({ level, hintText, explanation, onClose }) {
  return (
    <div
      style={{
        background: 'rgba(124, 92, 191, 0.18)',
        border: '1px solid rgba(124, 92, 191, 0.35)',
        borderRadius: '16px',
        padding: '14px 18px',
        margin: '16px 0',
        textAlign: 'left',
        color: '#ffffff',
        animation: 'slideInUp 0.3s ease'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <div style={{ fontWeight: 800, color: '#ffc107', fontSize: '0.95rem' }}>
          💡 Hint {level === 3 ? 'Solution' : level}:
        </div>
        <button
          type="button"
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '1rem' }}
        >
          ✕
        </button>
      </div>

      <p style={{ fontSize: '0.95rem', lineHeight: 1.5, color: 'rgba(255,255,255,0.9)' }}>
        {level === 3 ? explanation : hintText}
      </p>
    </div>
  );
}
