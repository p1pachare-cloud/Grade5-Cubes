import React, { useState, useEffect } from 'react';
import CubeStackerStation from '../simulations/CubeStackerStation';
import LayerDetectiveStation from '../simulations/LayerDetectiveStation';
import FormulaVaultStation from '../simulations/FormulaVaultStation';
import { useAudio } from '../../hooks/useAudio';
import { stationInstructionNarration } from '../../utils/narration';

export default function SimulatePhase({ onComplete, audioEnabled }) {
  const [stationIndex, setStationIndex] = useState(0);
  const [completedStations, setCompletedStations] = useState([false, false, false]);
  const { speak, stop } = useAudio(audioEnabled);

  useEffect(() => {
    speak(stationInstructionNarration(stationIndex));
    return () => stop();
  }, [stationIndex, speak, stop]);

  const handleStationComplete = (idx) => {
    const updated = [...completedStations];
    updated[idx] = true;
    setCompletedStations(updated);

    if (idx < 2) {
      setStationIndex(idx + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="simulate-screen">
      <div className="station-selector">
        {[
          { label: 'Cube Builder', icon: '🧱' },
          { label: 'Layer Detective', icon: '🔍' },
          { label: 'Formula Vault', icon: '🔢' }
        ].map((st, i) => (
          <div
            key={i}
            className={`station-tab ${stationIndex === i ? 'active' : ''}`}
            onClick={() => setStationIndex(i)}
          >
            <span className="station-tab-icon">{completedStations[i] ? '✓' : st.icon}</span>
            <span className="station-tab-label">{st.label}</span>
          </div>
        ))}
      </div>

      <div className="glass-card simulate-card">
        {stationIndex === 0 && <CubeStackerStation onComplete={() => handleStationComplete(0)} />}
        {stationIndex === 1 && <LayerDetectiveStation onComplete={() => handleStationComplete(1)} />}
        {stationIndex === 2 && <FormulaVaultStation onComplete={() => handleStationComplete(2)} />}
      </div>
    </div>
  );
}
