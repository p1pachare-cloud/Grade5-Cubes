import React, { useEffect } from 'react';
import Mascot from '../shared/Mascot';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import { useAudio } from '../../hooks/useAudio';
import { wonderNarration } from '../../utils/narration';
import { playClickSFX } from '../../utils/audio';

export default function WonderPhase({ onComplete, audioEnabled }) {
  const { speak, stop } = useAudio(audioEnabled);

  useEffect(() => {
    speak(wonderNarration());
    return () => stop();
  }, [speak, stop]);

  const handleComplete = () => {
    playClickSFX();
    onComplete();
  };

  return (
    <div className="wonder-screen">
      <div className="wonder-orb">
        🤔
      </div>

      <div className="glass-card wonder-card">
        <h2 style={{ fontSize: '1.6rem', color: 'var(--gold)', fontFamily: 'Fredoka, sans-serif', marginBottom: '8px' }}>
          <strong>How Many Cubes Fit Inside?</strong>
        </h2>
        <p style={{ fontSize: '1.12rem', color: 'rgba(255,255,255,0.95)', lineHeight: 1.45, marginBottom: '8px' }}>
          "<strong>Wei Ming</strong> is packing a toy box shaped like a cube. Each side is <strong>4 centimetres</strong>."
        </p>
        <p style={{ fontSize: '1.18rem', fontWeight: 800, color: '#ff9e80', marginBottom: '10px' }}>
          How many tiny <strong>1 cm unit cubes</strong> would it take to fill it up?
        </p>

        <div style={{ height: '115px', width: '100%', display: 'flex', justifyContent: 'center' }}>
          <CubeStackDiagram length={4} width={4} height={4} cubeColor="#e91e63" animated size="medium" showFormulaLabel={false} />
        </div>
      </div>

      <Mascot icon="🦉" mood="thinking" message="Let's find out what VOLUME really means!" />

      <button type="button" onClick={handleComplete} className="btn btn-primary btn-lg" style={{ marginTop: '4px', zIndex: 2 }}>
        Let's Discover! ➔
      </button>
    </div>
  );
}

