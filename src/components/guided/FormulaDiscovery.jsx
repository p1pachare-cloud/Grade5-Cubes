import React, { useState } from 'react';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import Mascot from '../shared/Mascot';
import { playClickSFX, playCorrectSFX, playIncorrectSFX } from '../../utils/audio';

/**
 * FormulaDiscovery Component
 * Guides Grade 5 students through building 2x2x2 and 3x3x3 cubes, asking them to input total cubes used
 * before revealing the general Volume formula (V = side * side * side = s³).
 */
export default function FormulaDiscovery({ onCompleteDiscovery }) {
  const [stageIndex, setStageIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);

  const discoveryStages = [
    {
      stage: 1,
      title: 'Stage 1: The 2×2×2 Cube',
      side: 2,
      expectedCount: '8',
      prompt: 'Look at this cube measuring 2 cm long, 2 cm wide, and 2 cm tall.',
      question: 'How many 1 cm³ unit cubes were used in total to build this 2×2×2 cube?',
      explanation: 'Correct! 2 cubes long × 2 cubes wide = 4 cubes per layer. 2 layers = 8 unit cubes in total!',
      hint: 'Calculate Layer 1 (2×2=4) + Layer 2 (2×2=4).'
    },
    {
      stage: 2,
      title: 'Stage 2: The 3×3×3 Cube',
      side: 3,
      expectedCount: '27',
      prompt: 'Now let’s scale up to a cube measuring 3 cm long, 3 cm wide, and 3 cm tall.',
      question: 'How many 1 cm³ unit cubes were used in total to build this 3×3×3 cube?',
      explanation: 'Spot on! 3 × 3 = 9 cubes per layer. With 3 layers, 9 × 3 = 27 unit cubes in total!',
      hint: 'Calculate 3 × 3 × 3.'
    },
    {
      stage: 3,
      title: 'Stage 3: The Formula Discovery!',
      side: 4,
      expectedCount: '64',
      prompt: 'Notice the pattern! 2×2×2 = 8. 3×3×3 = 27. To find Volume of ANY cube, we multiply side × side × side!',
      question: 'Using our formula (V = side³), what is the Volume of a 4 cm cube in cm³?',
      explanation: 'Brilliant discovery! 4 × 4 × 4 = 64 cm³. You unlocked the Volume Formula!',
      hint: 'Multiply 4 × 4 × 4.'
    }
  ];

  const current = discoveryStages[stageIndex];

  const handleCheckAnswer = () => {
    playClickSFX();
    if (String(userAnswer).trim() === current.expectedCount) {
      playCorrectSFX();
      setFeedback({ isCorrect: true, text: current.explanation });
    } else {
      playIncorrectSFX();
      setFeedback({ isCorrect: false, text: `Not quite! ${current.hint}` });
    }
  };

  const handleNextStage = () => {
    playClickSFX();
    setFeedback(null);
    setUserAnswer('');
    if (stageIndex < discoveryStages.length - 1) {
      setStageIndex((prev) => prev + 1);
    } else {
      onCompleteDiscovery && onCompleteDiscovery();
    }
  };

  const handleTryAgain = () => {
    playClickSFX();
    setFeedback(null);
    setUserAnswer('');
  };

  return (
    <div className="glass-card" style={{ padding: '24px', width: '100%', maxWidth: '850px', margin: '0 auto' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
        <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc107', margin: 0, fontSize: '1.65rem' }}>
          💡 Discovering the Volume Formula
        </h3>
        <span style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', fontWeight: 800 }}>
          Step {stageIndex + 1} of 3
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '20px', alignItems: 'center' }}>
        
        {/* Visual 3D Diagram */}
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ height: '160px', display: 'flex', justifyContent: 'center' }}>
            <CubeStackDiagram
              length={current.side}
              width={current.side}
              height={current.side}
              cubeColor="#3b82f6"
              animated
              size="medium"
              showFormulaLabel={false}
            />
          </div>
          <div style={{ color: '#38bdf8', fontWeight: 800, marginTop: '8px', fontFamily: 'Fredoka, sans-serif', fontSize: '1.1rem' }}>
            {current.side} cm × {current.side} cm × {current.side} cm Cube
          </div>
        </div>

        {/* Discovery Question & Input Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <Mascot icon="🦉" mood="thinking" message={current.prompt} />

          <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.4 }}>
            {current.question}
          </div>

          {!feedback ? (
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="number"
                placeholder="Enter number of cubes..."
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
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
                onClick={handleCheckAnswer}
                disabled={!userAnswer}
              >
                Check ✨
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background: feedback.isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                  border: `1.5px solid ${feedback.isCorrect ? '#10b981' : '#ef4444'}`,
                  color: feedback.isCorrect ? '#6ee7b7' : '#fca5a5',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  lineHeight: 1.45
                }}
              >
                {feedback.text}
              </div>

              {feedback.isCorrect ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleNextStage}
                  style={{ background: '#10b981', padding: '12px' }}
                >
                  {stageIndex < discoveryStages.length - 1
                    ? 'Next Discovery Stage ➔'
                    : 'Formula Unlocked! 🎉'}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleTryAgain}
                  style={{ background: '#ffc107', color: '#000000', fontWeight: 800, padding: '12px' }}
                >
                  Try Again 🔄
                </button>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
