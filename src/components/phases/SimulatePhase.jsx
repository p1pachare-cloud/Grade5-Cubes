import React, { useState, useEffect } from 'react';
import CubeAnatomy3D from '../three/CubeAnatomy3D';
import UnitCubeGridBuilder3D from '../three/UnitCubeGridBuilder3D';
import FormulaDiscovery from '../guided/FormulaDiscovery';
import LayerDetectiveStation from '../simulations/LayerDetectiveStation';
import RealObjectScaleViewer from '../realWorld/RealObjectScaleViewer';
import PackingChallenge from '../realWorld/PackingChallenge';
import BoxDesigner from '../realWorld/BoxDesigner';
import { useAudio } from '../../hooks/useAudio';
import { stationInstructionNarration } from '../../utils/narration';
import { playClickSFX, playCorrectSFX } from '../../utils/audio';

export default function SimulatePhase({ onComplete, audioEnabled }) {
  const [stationIndex, setStationIndex] = useState(0);
  const [station1SubMode, setStation1SubMode] = useState('anatomy'); // 'anatomy' or 'builder'
  const [station2SubMode, setStation2SubMode] = useState('discovery'); // 'discovery' or 'detective'
  const [station3SubMode, setStation3SubMode] = useState('designer'); // 'designer', 'scale', 'packing'
  const [completedStations, setCompletedStations] = useState([false, false, false]);
  const { speak, stop } = useAudio(audioEnabled);

  useEffect(() => {
    speak(stationInstructionNarration(stationIndex));
    return () => stop();
  }, [stationIndex, speak, stop]);

  const handleStationComplete = (idx) => {
    playCorrectSFX();
    const updated = [...completedStations];
    updated[idx] = true;
    setCompletedStations(updated);

    if (idx < 2) {
      setStationIndex(idx + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevStation = () => {
    if (stationIndex > 0) {
      playClickSFX();
      setStationIndex(stationIndex - 1);
    }
  };

  return (
    <div className="simulate-screen" style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* Top Station Navigation Selector Bar */}
      <div className="station-selector" style={{ marginBottom: '4px' }}>
        {[
          { label: 'Station 1: 3D Anatomy & Grid Builder', icon: '🧱' },
          { label: 'Station 2: Formula Discovery & Layer Detective', icon: '🔍' },
          { label: 'Station 3: Box Designer & Real Objects', icon: '🔢' }
        ].map((st, i) => (
          <div
            key={i}
            className={`station-tab ${stationIndex === i ? 'active' : ''}`}
            onClick={() => { playClickSFX(); setStationIndex(i); }}
            style={{ cursor: 'pointer' }}
          >
            <span className="station-tab-icon">{completedStations[i] ? '✓' : st.icon}</span>
            <span className="station-tab-label">
              {completedStations[i] ? `✓ Station ${i + 1}` : st.label}
            </span>
          </div>
        ))}
      </div>

      <div className="glass-card simulate-card" style={{ padding: '20px' }}>
        
        {/* STATION 1: 3D Anatomy Raycaster & 3D Unit Cube Grid Builder */}
        {stationIndex === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Station 1 Sub-Tab Switcher */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                type="button"
                className={`btn ${station1SubMode === 'anatomy' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { playClickSFX(); setStation1SubMode('anatomy'); }}
                style={{ padding: '6px 14px', fontSize: '0.85rem' }}
              >
                🔍 Clickable 3D Anatomy Inspector (Faces, Edges, Vertices)
              </button>
              <button
                type="button"
                className={`btn ${station1SubMode === 'builder' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { playClickSFX(); setStation1SubMode('builder'); }}
                style={{ padding: '6px 14px', fontSize: '0.85rem' }}
              >
                🧱 Interactive 3D Block Builder Grid
              </button>
            </div>

            {station1SubMode === 'anatomy' ? <CubeAnatomy3D /> : <UnitCubeGridBuilder3D />}
          </div>
        )}

        {/* STATION 2: Formula Discovery & Layer Detective */}
        {stationIndex === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Station 2 Sub-Tab Switcher */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                type="button"
                className={`btn ${station2SubMode === 'discovery' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { playClickSFX(); setStation2SubMode('discovery'); }}
                style={{ padding: '6px 14px', fontSize: '0.85rem' }}
              >
                💡 Formula Discovery Sequence (2³=8, 3³=27 → V=s³)
              </button>
              <button
                type="button"
                className={`btn ${station2SubMode === 'detective' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { playClickSFX(); setStation2SubMode('detective'); }}
                style={{ padding: '6px 14px', fontSize: '0.85rem' }}
              >
                🔍 Layer Detective (Stack Analysis)
              </button>
            </div>

            {station2SubMode === 'discovery' ? (
              <FormulaDiscovery onCompleteDiscovery={() => setStation2SubMode('detective')} />
            ) : (
              <LayerDetectiveStation onComplete={() => handleStationComplete(1)} />
            )}
          </div>
        )}

        {/* STATION 3: Box Designer, Real Object Scale & Packing Challenge */}
        {stationIndex === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Station 3 Sub-Tab Switcher */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn ${station3SubMode === 'designer' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { playClickSFX(); setStation3SubMode('designer'); }}
                style={{ padding: '6px 14px', fontSize: '0.85rem' }}
              >
                📐 Box Factor Designer
              </button>
              <button
                type="button"
                className={`btn ${station3SubMode === 'scale' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { playClickSFX(); setStation3SubMode('scale'); }}
                style={{ padding: '6px 14px', fontSize: '0.85rem' }}
              >
                📏 Relative 3D Scale Studio
              </button>
              <button
                type="button"
                className={`btn ${station3SubMode === 'packing' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { playClickSFX(); setStation3SubMode('packing'); }}
                style={{ padding: '6px 14px', fontSize: '0.85rem' }}
              >
                📦 Packing Capacity Challenge
              </button>
            </div>

            {station3SubMode === 'designer' && <BoxDesigner />}
            {station3SubMode === 'scale' && <RealObjectScaleViewer />}
            {station3SubMode === 'packing' && <PackingChallenge />}
          </div>
        )}

        {/* Bottom Navigation Control Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
          {stationIndex > 0 ? (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handlePrevStation}
              style={{ padding: '10px 18px', fontSize: '0.92rem' }}
            >
              ⬅️ Previous Station
            </button>
          ) : <div />}

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {stationIndex < 2 ? (
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => handleStationComplete(stationIndex)}
                style={{ padding: '12px 28px', fontSize: '1rem', background: 'linear-gradient(135deg, #ffc107, #f59e0b)', color: '#000000', fontWeight: 900 }}
              >
                Station {stationIndex + 1} Complete ➔ Proceed to Station {stationIndex + 2}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => handleStationComplete(2)}
                style={{ padding: '14px 32px', fontSize: '1.05rem', background: 'linear-gradient(135deg, #10b981, #059669)', color: '#ffffff', fontWeight: 900 }}
              >
                Complete Simulation Phase ➔ Advance to Practice Expedition 🎉
              </button>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
