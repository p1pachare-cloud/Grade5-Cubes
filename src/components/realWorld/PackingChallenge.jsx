import React, { useState } from 'react';
import Mascot from '../shared/Mascot';
import { playClickSFX, playCorrectSFX, playIncorrectSFX } from '../../utils/audio';

/**
 * PackingChallenge Component
 * Mini packing challenge simulation reinforcing Volume as real-world capacity.
 * Students calculate how many 1 cm³ unit blocks fit inside a container.
 */
export default function PackingChallenge() {
  const [boxSide, setBoxSide] = useState(10);
  const [userEstimate, setUserEstimate] = useState('');
  const [feedback, setFeedback] = useState(null);

  const totalCapacity = Math.pow(boxSide, 3);

  const handleVerify = () => {
    playClickSFX();
    if (parseInt(userEstimate, 10) === totalCapacity) {
      playCorrectSFX();
      setFeedback({
        isCorrect: true,
        text: `Spot on! Exactly ${totalCapacity.toLocaleString()} sugar cubes (1 cm³ each) fit inside a ${boxSide}×${boxSide}×${boxSide} cm container!`
      });
    } else {
      playIncorrectSFX();
      setFeedback({
        isCorrect: false,
        text: `Not quite! Remember: Volume = side × side × side (${boxSide} × ${boxSide} × ${boxSide}). Try again!`
      });
    }
  };

  return (
    <div className="glass-card" style={{ padding: '24px', width: '100%', maxWidth: '850px', margin: '0 auto' }}>
      <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc107', margin: '0 0 14px 0', fontSize: '1.65rem' }}>
        📦 Real-World Packing Challenge
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '20px', alignItems: 'center' }}>
        
        {/* Left Container Illustration */}
        <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '16px', padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '4.5rem', marginBottom: '8px' }}>📦</div>
          <div style={{ fontWeight: 800, color: '#38bdf8', fontSize: '1.2rem', fontFamily: 'Fredoka, sans-serif' }}>
            Gift Shipping Box ({boxSide} cm × {boxSide} cm × {boxSide} cm)
          </div>
          <div style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', marginTop: '6px', fontWeight: 600 }}>
            Unit Item: $1\text{ cm}^3$ Sugar Cubes 🧊
          </div>

          <div style={{ marginTop: '16px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
            {[5, 10, 12].map((s) => (
              <button
                key={s}
                type="button"
                className={`btn ${boxSide === s ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => {
                  playClickSFX();
                  setBoxSide(s);
                  setUserEstimate('');
                  setFeedback(null);
                }}
                style={{ padding: '6px 14px', fontSize: '0.92rem' }}
              >
                {s} cm Box
              </button>
            ))}
          </div>
        </div>

        {/* Right Challenge Interactive Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <Mascot
            icon="🦉"
            mood="thinking"
            message={`How many tiny 1 cm³ sugar cubes fit inside a ${boxSide} cm cube gift box?`}
          />

          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="number"
              placeholder="Type capacity..."
              value={userEstimate}
              onChange={(e) => setUserEstimate(e.target.value)}
              style={{
                flex: 1,
                padding: '14px 18px',
                borderRadius: '12px',
                border: '1.5px solid rgba(255,255,255,0.35)',
                background: 'rgba(0,0,0,0.3)',
                color: '#ffffff',
                fontSize: '1.2rem',
                fontWeight: 800
              }}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleVerify}
              disabled={!userEstimate}
            >
              Verify Capacity ✨
            </button>
          </div>

          {feedback && (
            <div
              style={{
                padding: '14px 18px',
                borderRadius: '12px',
                background: feedback.isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                border: `1.5px solid ${feedback.isCorrect ? '#10b981' : '#ef4444'}`,
                color: feedback.isCorrect ? '#6ee7b7' : '#fca5a5',
                fontSize: '1.05rem',
                fontWeight: 700,
                lineHeight: '1.45'
              }}
            >
              {feedback.text}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
