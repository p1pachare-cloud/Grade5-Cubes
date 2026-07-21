import React, { useEffect } from 'react';
import Mascot from '../shared/Mascot';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import { useAudio } from '../../hooks/useAudio';
import { wonderNarration } from '../../utils/narration';

export default function WonderPhase({ onComplete, audioEnabled }) {
  const { speak, stop } = useAudio(audioEnabled);

  useEffect(() => {
    speak(wonderNarration());
    return () => stop();
  }, [speak, stop]);

  return (
    <div className="wonder-screen">
      <div className="wonder-orb">
        🤔
      </div>

      <div className="glass-card wonder-card">
        <h2 style={{ fontSize: '1.4rem', color: 'var(--gold)', fontFamily: 'Fredoka, sans-serif', marginBottom: '8px' }}>
          How Many Cubes Fit Inside?
        </h2>
        <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.4, marginBottom: '8px' }}>
          "Sarah is packing a toy box shaped like a cube. Each side is 4 centimetres."
        </p>
        <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ff8a65', marginBottom: '12px' }}>
          How many tiny 1 cm cubes would it take to fill it up?
        </p>

        <div style={{ height: '140px', width: '100%', display: 'flex', justifyContent: 'center' }}>
          <CubeStackDiagram length={4} width={4} height={4} cubeColor="#e91e63" animated size="medium" showFormulaLabel={false} />
        </div>
      </div>

      <Mascot icon="🦉" mood="thinking" message="Let's find out what VOLUME really means!" />

      <button type="button" onClick={onComplete} className="btn btn-primary btn-lg" style={{ marginTop: '8px' }}>
        Let's Discover! ➔
      </button>
    </div>
  );
}
