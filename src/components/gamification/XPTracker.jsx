import React from 'react';

export default function XPTracker({ xp = 0 }) {
  return (
    <div className="stat-badge xp" title="Total XP Earned">
      <span>⭐</span>
      <span>{xp} XP</span>
    </div>
  );
}
