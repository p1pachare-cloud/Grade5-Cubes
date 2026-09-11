import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

const CELEBRATION_MESSAGES = [
  'Excellent!',
  'Fantastic Work!',
  'Superb Job!',
  'Volume Superstar!'
];

export default function FeedbackOverlay({
  isCorrect = true,
  explanation = '',
  xpEarned = 10,
  onContinue,
  onTryAgain
}) {
  useEffect(() => {
    if (isCorrect) {
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.55 }
      });
    }
  }, [isCorrect]);

  const randomMsg = isCorrect
    ? CELEBRATION_MESSAGES[Math.floor(Math.random() * CELEBRATION_MESSAGES.length)]
    : 'Not quite! Let\'s try again!';

  return (
    <div className={`feedback-overlay ${isCorrect ? 'correct' : 'wrong'}`}>
      <div className="feedback-content animate-pop">
        <span className="feedback-emoji">{isCorrect ? '🎉' : '💡'}</span>
        <div className="feedback-message" style={{ color: isCorrect ? '#00e676' : '#ff5252' }}>
          <strong>{randomMsg}</strong>
        </div>

        {isCorrect && (
          <div style={{ color: '#ffc107', fontWeight: 800, fontSize: '1.2rem', marginBottom: '12px' }}>
            +<strong>{xpEarned} XP</strong> Earned! ⭐
          </div>
        )}

        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', lineHeight: 1.5, marginBottom: '20px' }}>
          {explanation}
        </p>

        {isCorrect ? (
          <button
            type="button"
            onClick={onContinue}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            Continue Expedition ➔
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
            <button
              type="button"
              onClick={onTryAgain || onContinue}
              className="btn btn-primary"
              style={{ flex: 1, background: '#ffc107', color: '#000000', fontWeight: 800 }}
            >
              Try Again 🔄
            </button>
            {onContinue && onTryAgain && (
              <button
                type="button"
                onClick={onContinue}
                className="btn btn-outline"
                style={{ flex: 1 }}
              >
                Skip ➔
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

