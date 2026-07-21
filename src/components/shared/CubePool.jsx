import React from 'react';

export default function CubePool({ count = 12, placedCount = 0, onAddCube, selected = false }) {
  const remaining = Math.max(0, count - placedCount);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        background: '#f1f5f9',
        padding: '12px 20px',
        borderRadius: '16px',
        margin: '12px 0'
      }}
    >
      <div style={{ fontWeight: 700, color: '#334155' }}>
        Cube Supply Pool ({remaining} remaining):
      </div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {Array.from({ length: Math.min(remaining, 12) }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={onAddCube}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              border: 'none',
              background: 'linear-gradient(135deg, #e91e63 0%, #c2185b 100%)',
              color: 'white',
              fontSize: '1.2rem',
              cursor: 'pointer',
              boxShadow: '0 4px 8px rgba(233, 30, 99, 0.3)',
              transition: 'transform 0.15s ease'
            }}
            title="Tap to place unit cube"
          >
            🧊
          </button>
        ))}
      </div>
    </div>
  );
}
