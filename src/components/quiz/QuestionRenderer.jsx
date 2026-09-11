import React, { useState, useEffect } from 'react';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import NumberPad from '../shared/NumberPad';
import HintOverlay from './HintOverlay';
import { useAudio } from '../../hooks/useAudio';
import { questionNarration, hintNarration } from '../../utils/narration';
import { playClickSFX } from '../../utils/audio';

export default function QuestionRenderer({ question, audioEnabled = true, onAnswer }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [numInput, setNumInput] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const { speak } = useAudio(audioEnabled);

  useEffect(() => {
    setSelectedOption(null);
    setNumInput('');
    setHintLevel(0);
  }, [question]);

  if (!question) return null;

  const {
    questionText,
    visual,
    options,
    length,
    width,
    height,
    missingSlot,
    cubeColor,
    hint1,
    hint2,
    explanation
  } = question;

  const handleOptionSelect = (opt) => {
    playClickSFX();
    setSelectedOption(opt);
  };

  const handleReplayQuestion = () => {
    playClickSFX();
    speak(questionNarration(question));
  };

  const handleToggleHint = () => {
    playClickSFX();
    const nextLevel = Math.min(hintLevel + 1, 3);
    setHintLevel(nextLevel);

    const hintTextToSpeak = nextLevel === 1 ? hint1 : nextLevel === 2 ? hint2 : explanation;
    speak(hintNarration(hintTextToSpeak));
  };

  const handleSubmit = () => {
    playClickSFX();
    let ans = selectedOption;
    if (visual === 'equation' && !options) {
      ans = parseInt(numInput, 10);
    }
    if (ans === null || ans === undefined || ans === '') return;
    onAnswer(ans);
  };

  return (
    <div style={{ textAlign: 'center', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '14px' }}>
        <h3 style={{ fontSize: '1.38rem', color: '#ffffff', lineHeight: 1.4, fontFamily: 'Fredoka, sans-serif', margin: 0, fontWeight: 800 }}>
          <strong>{questionText}</strong>
        </h3>
        <button
          type="button"
          onClick={handleReplayQuestion}
          className="btn-secondary"
          style={{ padding: '6px 12px', fontSize: '1.05rem', borderRadius: '14px' }}
          title="Listen to question narration"
        >
          🔊
        </button>
      </div>

      {visual === 'cubeStack' && (
        <div style={{ minHeight: '220px', width: '100%', display: 'flex', justifyContent: 'center', margin: '12px 0', alignItems: 'center' }}>
          <CubeStackDiagram
            length={length}
            width={width}
            height={height}
            missingSlot={missingSlot}
            cubeColor={cubeColor || '#e91e63'}
            animated
            size="medium"
          />
        </div>
      )}

      {visual === 'equation' && (
        <div
          style={{
            fontSize: '1.9rem',
            fontFamily: 'Fredoka, sans-serif',
            color: '#ffc107',
            margin: '12px 0',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1.5px solid rgba(255, 255, 255, 0.2)',
            padding: '12px 24px',
            borderRadius: '16px',
            display: 'inline-block'
          }}
        >
          <strong>{`${missingSlot === 'length' ? '?' : length} × ${missingSlot === 'width' ? '?' : width} × ${missingSlot === 'height' ? '?' : height} = ${missingSlot === 'volume' ? '?' : length * width * height}`}</strong>
        </div>
      )}

      {options && options.length > 0 ? (
        <div className="options-grid" style={{ margin: '14px 0' }}>
          {options.map((opt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleOptionSelect(opt)}
              className={`option-btn ${selectedOption === opt ? 'selected' : ''}`}
            >
              <strong>{opt}</strong>
            </button>
          ))}
        </div>
      ) : (
        <NumberPad value={numInput} onChange={setNumInput} onSubmit={handleSubmit} />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={handleToggleHint}
        >
          {hintLevel === 0 ? 'Need a hint? 💡' : hintLevel === 1 ? 'Show Hint 2 💡' : 'Show Full Solution 📖'}
        </button>

        {options && (
          <button
            type="button"
            className="btn btn-primary"
            disabled={selectedOption === null}
            onClick={handleSubmit}
          >
            Check Answer ✓
          </button>
        )}
      </div>

      {hintLevel > 0 && (
        <HintOverlay
          level={hintLevel}
          hintText={hintLevel === 1 ? hint1 : hint2}
          explanation={explanation}
          onClose={() => setHintLevel(0)}
        />
      )}
    </div>
  );
}

