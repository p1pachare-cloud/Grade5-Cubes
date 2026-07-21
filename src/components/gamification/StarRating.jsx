import React from 'react';

export default function StarRating({ stars = 0, maxStars = 3 }) {
  return (
    <div style={{ display: 'inline-flex', gap: '4px' }}>
      {Array.from({ length: maxStars }).map((_, i) => (
        <span key={i} style={{ fontSize: '1.2rem', opacity: i < stars ? 1 : 0.25 }}>
          ⭐
        </span>
      ))}
    </div>
  );
}
