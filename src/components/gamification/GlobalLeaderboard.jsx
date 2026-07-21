import React from 'react';

const DUMMY_LEADERBOARD = [
  { rank: 1, name: 'Sora K. (Tokyo)', xp: 450, avatar: '🦊' },
  { rank: 2, name: 'Amira M. (Cairo)', xp: 390, avatar: '🦁' },
  { rank: 3, name: 'Leo P. (Paris)', xp: 340, avatar: '🦉' },
  { rank: 4, name: 'You (Explorer)', xp: 180, avatar: '🚀', isUser: true }
];

export default function GlobalLeaderboard({ userXP = 180 }) {
  const updatedList = DUMMY_LEADERBOARD.map(item =>
    item.isUser ? { ...item, xp: userXP } : item
  ).sort((a, b) => b.xp - a.xp);

  return (
    <div className="glass-card" style={{ maxWidth: '540px', width: '100%', padding: '20px', margin: '16px 0' }}>
      <h3 style={{ color: '#ffc107', fontFamily: 'Fredoka, sans-serif', marginBottom: '12px' }}>
        🏆 Global Expedition Leaderboard
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {updatedList.map((entry, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              background: entry.isUser ? 'rgba(255, 193, 7, 0.16)' : 'rgba(255, 255, 255, 0.04)',
              border: entry.isUser ? '1px solid #ffc107' : '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontWeight: 800, color: '#ffc107', width: '20px' }}>#{idx + 1}</span>
              <span style={{ fontSize: '1.2rem' }}>{entry.avatar}</span>
              <span style={{ fontWeight: 700, color: entry.isUser ? '#ffc107' : '#ffffff' }}>{entry.name}</span>
            </div>
            <span style={{ fontWeight: 800, color: '#00e676' }}>{entry.xp} XP</span>
          </div>
        ))}
      </div>
    </div>
  );
}
