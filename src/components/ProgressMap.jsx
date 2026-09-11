import React from 'react';
import { playClickSFX } from '../utils/audio';

export default function ProgressMap({
  currentPhase,
  onSelectPhase,
  phaseComplete = {},
  audioEnabled = true,
  onToggleAudio
}) {
  const phases = [
    { id: 'wonder', name: 'Wonder', label: '1', icon: '🤔' },
    { id: 'story', name: 'Story', label: '2', icon: '📖' },
    { id: 'simulate', name: 'Simulate', label: '3', icon: '🧪' },
    { id: 'play', name: 'Practice', label: '4', icon: '🎮' },
    { id: 'reflect', name: 'Reflect', label: '5', icon: '📓' }
  ];

  const handleStepClick = (phaseId) => {
    playClickSFX();
    onSelectPhase(phaseId);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: 'rgba(12, 14, 40, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(30, 34, 89, 0.8)',
        padding: '10px 20px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.35)'
      }}
    >
      <div
        style={{
          maxWidth: '1300px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        {/* Left Side: Brand Logo & Home Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={() => handleStepClick('intro')}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #ffc107, #ffe033)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 2px 10px rgba(255, 193, 7, 0.4)'
            }}
            title="Go to Intro / Home"
          >
            🧊
          </button>

          <button
            type="button"
            onClick={() => handleStepClick('intro')}
            style={{
              background: '#191c4d',
              border: '1px solid #3b429f',
              color: '#ffc107',
              borderRadius: '20px',
              padding: '6px 14px',
              fontSize: '0.95rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'Fredoka, sans-serif'
            }}
          >
            <span>🏠 Home</span>
          </button>

          <div style={{ fontWeight: 800, fontFamily: 'Fredoka, sans-serif', color: '#ffc107', fontSize: '1.35rem' }}>
            CubeExplorers
            <span style={{ fontSize: '0.85rem', background: '#191c4d', color: '#ffca28', padding: '3px 10px', borderRadius: '12px', marginLeft: '8px', border: '1px solid #3b429f', fontWeight: 800 }}>
              Grade 5
            </span>
          </div>
        </div>

        {/* 5-Phase Tracker Stepper */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', padding: '2px 0' }}>
          {phases.map((p, idx) => {
            const isActive = currentPhase === p.id;
            const isDone = phaseComplete[p.id];

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleStepClick(p.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 16px',
                  borderRadius: '20px',
                  fontSize: '0.98rem',
                  fontWeight: 800,
                  fontFamily: 'Fredoka, sans-serif',
                  border: isActive
                    ? '2px solid #ffc107'
                    : isDone
                    ? '1px solid #3b429f'
                    : '1px solid rgba(255,255,255,0.2)',
                  background: isActive
                    ? 'linear-gradient(90deg, #ffc107, #ffe033)'
                    : isDone
                    ? '#191c4d'
                    : '#13153b',
                  color: isActive ? '#000000' : isDone ? '#ffc107' : 'rgba(255,255,255,0.85)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: isActive ? '#000000' : '#0c0e28',
                    color: isActive ? '#ffc107' : '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.82rem',
                    fontWeight: 900
                  }}
                >
                  {isDone ? '✓' : p.label}
                </span>
                <span>{p.icon} {p.name}</span>
              </button>
            );
          })}

          {/* Sound Mute Toggle Button */}
          <button
            type="button"
            onClick={() => {
              playClickSFX();
              onToggleAudio();
            }}
            style={{
              background: audioEnabled ? 'rgba(255, 193, 7, 0.2)' : '#191c4d',
              border: `1px solid ${audioEnabled ? '#ffc107' : '#3b429f'}`,
              color: audioEnabled ? '#ffc107' : '#aaa',
              borderRadius: '50%',
              width: '38px',
              height: '38px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '1.05rem',
              marginLeft: '4px'
            }}
            title={audioEnabled ? 'Mute Narration' : 'Enable Narration'}
          >
            {audioEnabled ? '🔊' : '🔇'}
          </button>
        </div>

      </div>
    </header>
  );
}
