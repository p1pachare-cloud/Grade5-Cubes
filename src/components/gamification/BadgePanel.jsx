import React from 'react';
import { BADGES } from '../../utils/badgeEngine';

export default function BadgePanel({ unlockedBadgeIds = [] }) {
  return (
    <div style={{ margin: '20px 0' }}>
      <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#1e293b', marginBottom: '12px' }}>
        Unlocked Expedition Badges ({unlockedBadgeIds.length}/{BADGES.length})
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
        {BADGES.map((badge) => {
          const isUnlocked = unlockedBadgeIds.includes(badge.id);
          return (
            <div
              key={badge.id}
              style={{
                background: isUnlocked ? '#fffbe6' : '#f1f5f9',
                border: isUnlocked ? '2px solid #ffe58f' : '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '12px',
                textAlign: 'center',
                opacity: isUnlocked ? 1 : 0.6
              }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>
                {isUnlocked ? badge.label.split(' ')[0] : '🔒'}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#334155' }}>
                {badge.label.split(' ').slice(1).join(' ')}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>
                {badge.description}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
