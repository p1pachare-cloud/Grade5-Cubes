import React from 'react';
import { playClickSFX } from '../../utils/audio';

export default function BottomNavBar({ xp = 0, streak = 0, badges = [], audioEnabled = true, onToggleAudio, onOpenBadges }) {
  return (
    <footer
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '56px',
        background: 'rgba(10, 10, 46, 0.92)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        zIndex: 50,
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.4)'
      }}
    >
      {/* Left XP & Streak Stats */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 193, 7, 0.18)', padding: '7px 16px', borderRadius: '20px', border: '1px solid rgba(255, 193, 7, 0.45)' }}>
          <span style={{ fontSize: '1.25rem' }}>⭐</span>
          <span style={{ fontWeight: 800, color: '#ffc107', fontSize: '1.08rem', fontFamily: 'Fredoka, sans-serif' }}>
            {xp} XP
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(239, 68, 68, 0.18)', padding: '7px 16px', borderRadius: '20px', border: '1px solid rgba(239, 68, 68, 0.45)' }}>
          <span style={{ fontSize: '1.25rem' }}>🔥</span>
          <span style={{ fontWeight: 800, color: '#f87171', fontSize: '1.08rem', fontFamily: 'Fredoka, sans-serif' }}>
            {streak} Streak
          </span>
        </div>
      </div>

      {/* Right Badges Panel Trigger & Audio Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          type="button"
          onClick={() => {
            playClickSFX();
            onOpenBadges && onOpenBadges();
          }}
          style={{
            background: 'rgba(124, 92, 191, 0.28)',
            border: '1.5px solid rgba(168, 85, 247, 0.55)',
            color: '#e9d5ff',
            padding: '7px 16px',
            borderRadius: '20px',
            fontWeight: 800,
            fontSize: '1.02rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'Fredoka, sans-serif'
          }}
        >
          <span>🏆 Badges</span>
          <span style={{ background: '#7c5cbf', color: '#ffffff', padding: '2px 9px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 900 }}>
            {badges.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            playClickSFX();
            onToggleAudio && onToggleAudio();
          }}
          style={{
            background: audioEnabled ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.1)',
            border: `1.5px solid ${audioEnabled ? '#10b981' : 'rgba(255,255,255,0.25)'}`,
            color: audioEnabled ? '#6ee7b7' : '#ffffff',
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '1.15rem'
          }}
          title={audioEnabled ? 'Sound On' : 'Sound Off'}
        >
          {audioEnabled ? '🔊' : '🔇'}
        </button>
      </div>
    </footer>
  );
}
