import React from 'react';

export default function Mascot({ mood = 'idle', message = '', icon = '🦉' }) {
  if (!message) return null;

  return (
    <div className="mascot-container">
      <div className="mascot">{icon}</div>
      <div className="speech-bubble">{message}</div>
    </div>
  );
}
