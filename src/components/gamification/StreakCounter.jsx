import React from 'react';

export default function StreakCounter({ streak = 0 }) {
  return (
    <div className="stat-badge streak" title="Consecutive Answer Streak">
      <span>🔥</span>
      <span>{streak}</span>
    </div>
  );
}
