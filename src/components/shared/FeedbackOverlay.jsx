import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function FeedbackOverlay({
  isCorrect = true,
  explanation = '',
  xpEarned = 10,
  onContinue
}) {
  useEffect(() => {
    if (isCorrect) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [isCorrect]);

  return (
    <div className={`feedback-overlay ${isCorrect ? 'correct' : 'wrong'}`}>
      <div className="feedback-content animate-pop">
        <span className="feedback-emoji">{isCorrect ? '🎉' : '🤔'}</span>
        <div className="feedback-message" style={{ color: isCorrect ? '#00e676' : '#ff5252' }}>
          {isCorrect ? 'Great job!' : 'Not quite!'}
        </div>

        {isCorrect && (
          <div style={{ color: '#ffc107', fontWeight: 800, fontSize: '1.2rem', marginBottom: '12px' }}>
            +{xpEarned} XP Earned! ⭐
          </div>
        )}

        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', lineHeight: 1.5, marginBottom: '20px' }}>
          {explanation}
        </p>

        <button
          type="button"
          onClick={onContinue}
          className={`btn ${isCorrect ? 'btn-primary' : 'btn-outline'}`}
          style={{ width: '100%' }}
        >
          Continue Expedition ➔
        </button>
      </div>
    </div>
  );
}
