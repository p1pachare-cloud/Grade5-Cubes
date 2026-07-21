import React, { useState } from 'react';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import NumberPad from '../shared/NumberPad';
import HintOverlay from './HintOverlay';

export default function QuestionRenderer({ question, onAnswer }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [numInput, setNumInput] = useState('');
  const [hintLevel, setHintLevel] = useState(0);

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
    setSelectedOption(opt);
  };

  const handleSubmit = () => {
    let ans = selectedOption;
    if (visual === 'equation' && !options) {
      ans = parseInt(numInput, 10);
    }
    if (ans === null || ans === undefined || ans === '') return;
    onAnswer(ans);
  };

  return (
    <div style={{ textAlign: 'center', width: '100%' }}>
      <h3 style={{ fontSize: '1.15rem', color: '#ffffff', marginBottom: '12px', lineHeight: 1.35, fontFamily: 'Fredoka, sans-serif' }}>
        {questionText}
      </h3>

      {visual === 'cubeStack' && (
        <div style={{ height: '140px', width: '100%', display: 'flex', justifyContent: 'center', margin: '6px 0' }}>
          <CubeStackDiagram
            length={length}
            width={width}
            height={height}
            missingSlot={missingSlot}
            cubeColor={cubeColor || '#7c5cbf'}
            animated
            size="medium"
          />
        </div>
      )}

      {visual === 'equation' && (
        <div
          style={{
            fontSize: '1.6rem',
            fontFamily: 'Fredoka, sans-serif',
            color: '#ffc107',
            margin: '10px 0',
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            padding: '10px 20px',
            borderRadius: '16px',
            display: 'inline-block'
          }}
        >
          {`${missingSlot === 'length' ? '?' : length} × ${missingSlot === 'width' ? '?' : width} × ${missingSlot === 'height' ? '?' : height} = ${missingSlot === 'volume' ? '?' : length * width * height}`}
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
              {opt}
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
          onClick={() => setHintLevel(prev => Math.min(prev + 1, 3))}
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
