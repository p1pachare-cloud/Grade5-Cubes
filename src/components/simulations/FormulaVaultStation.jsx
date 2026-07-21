import React, { useState } from 'react';
import NumberPad from '../shared/NumberPad';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import Mascot from '../shared/Mascot';

export default function FormulaVaultStation({ onComplete }) {
  const [val, setVal] = useState('');
  const [showDiagram, setShowDiagram] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const targetVol = 4 * 3 * 2; // 24

  const handleSubmit = () => {
    if (parseInt(val, 10) === targetVol) {
      onComplete();
    } else {
      setErrorMsg(`4 × 3 × 2 = 24! Multiply length (4) × width (3) × height (2).`);
    }
  };

  return (
    <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Mascot mood="thinking" message="Station C: Fill in the missing total volume equation!" />

      <div
        style={{
          fontSize: '1.6rem',
          fontFamily: 'Fredoka, sans-serif',
          color: '#ffffff',
          margin: '12px 0',
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          padding: '12px 24px',
          borderRadius: '16px',
          display: 'inline-block',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}
      >
        4 × 3 × 2 = <span style={{ color: '#ffc107', borderBottom: '3px solid #ffc107', padding: '0 8px' }}>{val || '?'}</span>
      </div>

      <div style={{ margin: '4px 0' }}>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setShowDiagram(!showDiagram)}
        >
          {showDiagram ? 'Hide Box 🧊' : 'Show me the box 🧊'}
        </button>
      </div>

      {showDiagram && (
        <div style={{ height: '120px', display: 'flex', justifyContent: 'center', margin: '6px 0' }}>
          <CubeStackDiagram length={4} width={3} height={2} cubeColor="#5b8def" animated size="medium" showFormulaLabel={false} />
        </div>
      )}

      {errorMsg && <div style={{ color: '#ef5350', fontWeight: 700, margin: '6px 0', fontSize: '0.9rem' }}>{errorMsg}</div>}

      <NumberPad value={val} onChange={setVal} onSubmit={handleSubmit} />
    </div>
  );
}
