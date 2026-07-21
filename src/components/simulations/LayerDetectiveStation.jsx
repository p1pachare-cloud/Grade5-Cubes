import React, { useState } from 'react';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import Mascot from '../shared/Mascot';

export default function LayerDetectiveStation({ onComplete }) {
  const cards = [
    { id: 0, length: 3, width: 2, height: 2, volume: 12 },
    { id: 1, length: 3, width: 3, height: 2, volume: 18, isCorrect: true },
    { id: 2, length: 4, width: 2, height: 2, volume: 16 },
    { id: 3, length: 2, width: 2, height: 4, volume: 16 }
  ];

  const [selected, setSelected] = useState(null);
  const [showLayersHint, setShowLayersHint] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = () => {
    if (selected === null) {
      setErrorMsg('Please select a stack card first!');
      return;
    }
    if (cards[selected].isCorrect) {
      onComplete();
    } else {
      setErrorMsg('Not quite! Count each layer carefully: 3 × 3 = 9 cubes per layer, 2 layers = 18!');
    }
  };

  return (
    <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Mascot mood="thinking" message="Station B: Which isometric stack has a volume of 18 cubic units?" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', width: '100%', margin: '12px 0' }}>
        {cards.map((c, i) => (
          <div
            key={i}
            onClick={() => { setSelected(i); setErrorMsg(''); }}
            style={{
              background: selected === i ? 'rgba(255, 193, 7, 0.16)' : 'rgba(255, 255, 255, 0.05)',
              border: selected === i ? '2px solid #ffc107' : '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '16px',
              padding: '10px 6px',
              cursor: 'pointer',
              boxShadow: selected === i ? '0 0 16px rgba(255, 193, 7, 0.3)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <div style={{ height: '90px', display: 'flex', justifyContent: 'center' }}>
              <CubeStackDiagram length={c.length} width={c.width} height={c.height} showFormulaLabel={false} size="small" />
            </div>
            <div style={{ marginTop: '4px', fontWeight: 700, color: selected === i ? '#ffc107' : '#ffffff', fontFamily: 'Fredoka, sans-serif' }}>
              Stack {i + 1}
            </div>
            {showLayersHint && (
              <div style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '2px' }}>
                Layer: {c.length} × {c.width} = {c.length * c.width} ({c.height} layers)
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ margin: '6px 0' }}>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setShowLayersHint(!showLayersHint)}
        >
          {showLayersHint ? 'Hide Layer Hint 👁️' : 'Show me the layers hint 💡'}
        </button>
      </div>

      {errorMsg && <div style={{ color: '#ef5350', fontWeight: 700, margin: '6px 0', fontSize: '0.9rem' }}>{errorMsg}</div>}

      <button type="button" onClick={handleSubmit} className="btn btn-primary" style={{ marginTop: '8px' }}>
        Submit Selection ✓
      </button>
    </div>
  );
}
