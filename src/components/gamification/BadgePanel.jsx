import React from 'react';
import { BADGES } from '../../utils/badgeEngine';
import { playClickSFX } from '../../utils/audio';

export default function BadgePanel({ unlockedBadgeIds = [], onClose }) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div
        className="glass-card animate-pop"
        style={{
          maxWidth: '650px',
          width: '100%',
          maxHeight: '85vh',
          overflowY: 'auto',
          padding: '24px',
          border: '1px solid rgba(255, 193, 7, 0.4)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc107', margin: 0, fontSize: '1.4rem' }}>
            🏆 Expedition Badges ({unlockedBadgeIds.length}/{BADGES.length})
          </h3>

          {onClose && (
            <button
              type="button"
              onClick={() => {
                playClickSFX();
                onClose();
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.7)',
                fontSize: '1.4rem',
                cursor: 'pointer',
                fontWeight: 800
              }}
            >
              ✕
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
          {BADGES.map((badge) => {
            const isUnlocked = unlockedBadgeIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                style={{
                  background: isUnlocked ? 'rgba(255, 193, 7, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                  border: isUnlocked ? '1px solid #ffc107' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '14px',
                  padding: '14px 10px',
                  textAlign: 'center',
                  opacity: isUnlocked ? 1 : 0.55
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '6px' }}>
                  {isUnlocked ? badge.label.split(' ')[0] : '🔒'}
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.88rem', color: isUnlocked ? '#ffffff' : 'rgba(255,255,255,0.6)', fontFamily: 'Fredoka, sans-serif' }}>
                  {badge.label.split(' ').slice(1).join(' ')}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginTop: '4px', lineHeight: '1.3' }}>
                  {badge.description}
                </div>
              </div>
            );
          })}
        </div>

        {onClose && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              playClickSFX();
              onClose();
            }}
            style={{ width: '100%', marginTop: '20px', padding: '12px' }}
          >
            Close Badges Panel
          </button>
        )}
      </div>
    </div>
  );
}
