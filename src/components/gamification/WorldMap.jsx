import React from 'react';
import { WORLD_MAP_DATA } from '../../data/worldMapData';

export default function WorldMap({ worldScores = [], currentWorld = 0, onSelectWorld }) {
  return (
    <div style={{ width: '100%', maxWidth: '640px', margin: '0 auto 6px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', padding: '0 4px' }}>
        <h3 style={{ fontSize: '0.95rem', color: '#ffc107', fontFamily: 'Fredoka, sans-serif', margin: 0 }}>
          🌍 World {currentWorld + 1}: {WORLD_MAP_DATA[currentWorld]?.name}
        </h3>
        <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', fontWeight: 700 }}>
          {WORLD_MAP_DATA[currentWorld]?.country}
        </span>
      </div>

      <div
        className="world-scroll-bar"
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          scrollbarWidth: 'none'
        }}
      >
        {WORLD_MAP_DATA.map((w, idx) => {
          const isSelected = currentWorld === idx;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => onSelectWorld(idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '20px',
                border: isSelected ? '1.5px solid #ffc107' : '1px solid rgba(255,255,255,0.12)',
                background: isSelected ? 'rgba(255, 193, 7, 0.22)' : 'rgba(22, 22, 80, 0.6)',
                color: isSelected ? '#ffc107' : 'rgba(255,255,255,0.8)',
                cursor: 'pointer',
                flexShrink: 0,
                fontSize: '0.82rem',
                fontFamily: 'Fredoka, sans-serif',
                fontWeight: 700,
                transition: 'all 0.15s ease'
              }}
            >
              <span>{w.icon}</span>
              <span>W{idx + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
