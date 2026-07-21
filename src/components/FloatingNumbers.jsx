import React, { useMemo } from 'react';

const SYMBOLS = ['12', '24', '3×2×2', 'cm³', '🧊', '⭐', '📦', '8', '27', '64', '125', '1000', 'V=l×w×h', '36', '48', '60'];

export default function FloatingNumbers() {
  const items = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      symbol: SYMBOLS[i % SYMBOLS.length],
      left: `${(i * 7 + 5) % 90}%`,
      delay: `${(i * 1.6) % 15}s`,
      size: `${1.8 + (i % 3) * 0.5}rem`
    }));
  }, []);

  return (
    <div className="floating-numbers">
      {items.map(item => (
        <span
          key={item.id}
          className="floating-number"
          style={{
            left: item.left,
            animationDelay: item.delay,
            fontSize: item.size
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
