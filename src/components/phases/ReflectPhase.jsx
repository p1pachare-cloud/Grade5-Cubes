import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import BadgePanel from '../gamification/BadgePanel';
import GlobalLeaderboard from '../gamification/GlobalLeaderboard';
import { useAudio } from '../../hooks/useAudio';
import { reflectNarration } from '../../utils/narration';

export default function ReflectPhase({ onRestart, audioEnabled, userStats = {} }) {
  const [journalText, setJournalText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { speak, stop } = useAudio(audioEnabled);

  useEffect(() => {
    speak(reflectNarration());
    return () => stop();
  }, [speak, stop]);

  return (
    <div className="reflect-screen" style={{ width: '100%', maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ fontSize: '3.5rem', marginBottom: '8px' }} className="animate-pop">
        🏆
      </div>

      <h2 style={{ fontSize: '2.4rem', color: '#ffc107', fontFamily: 'Fredoka, sans-serif', marginBottom: '10px' }}>
        Expedition Completed!
      </h2>

      <Mascot icon="🦉" mood="celebrating" message="You are an official Cubes & Volume Master!" />

      {/* Stamped Explorer Passport */}
      <div className="glass-card reflect-card" style={{ margin: '14px 0', border: '1.5px solid rgba(255, 193, 7, 0.4)' }}>
        <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc107', marginBottom: '14px', textAlign: 'center', fontSize: '1.4rem' }}>
          🛂 Explorer World Passport
        </h3>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {['🇯🇵', '🇪🇬', '🇫🇷', '🇧🇷', '🇮🇳', '🇬🇧', '🇺🇸', '🇦🇺', '🇿🇦', '🇮🇹'].map((flag, i) => (
            <div
              key={i}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: '2px solid #ffc107',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 0 12px rgba(255, 193, 7, 0.25)'
              }}
              title={`World ${i + 1} Stamped!`}
            >
              {flag}
            </div>
          ))}
        </div>
      </div>

      {/* Reflection Journal */}
      <div className="glass-card reflect-card" style={{ margin: '12px 0', textAlign: 'left' }}>
        <h4 style={{ color: '#ffc107', fontFamily: 'Fredoka, sans-serif', marginBottom: '10px', fontSize: '1.25rem' }}>
          📓 Journal Reflection Prompt:
        </h4>
        <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1.1rem', marginBottom: '14px', fontWeight: 600, lineHeight: 1.45 }}>
          "Can you build a box of volume 24 in your head? What length, width, and height dimensions did you pick?"
        </p>
        <textarea
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
          placeholder="Type your reflection here..."
          rows={3}
          style={{
            width: '100%',
            borderRadius: '12px',
            border: '1.5px solid rgba(255,255,255,0.25)',
            background: 'rgba(0,0,0,0.3)',
            color: '#ffffff',
            padding: '14px',
            fontSize: '1.1rem',
            fontFamily: 'Nunito, sans-serif',
            marginBottom: '10px',
            fontWeight: 600
          }}
        />
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="btn btn-outline"
          style={{ width: '100%' }}
        >
          {submitted ? 'Saved to LearnFlow Journal ✓' : 'Save Reflection'}
        </button>
      </div>

      <BadgePanel unlockedBadgeIds={['cube_explorer', 'cube_builder', 'volume_champion', 'full_journey', 'world_traveler']} />

      <GlobalLeaderboard userXP={userStats.xp || 180} />

      <button type="button" onClick={onRestart} className="btn btn-primary btn-lg" style={{ marginTop: '20px' }}>
        Replay Expedition 🔄
      </button>
    </div>
  );
}
