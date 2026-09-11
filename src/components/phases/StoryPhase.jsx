import React, { useState, useEffect } from 'react';
import { STORY_PANELS } from '../../data/storyContent';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import Mascot from '../shared/Mascot';
import { useAudio } from '../../hooks/useAudio';
import { storyPanelNarration } from '../../utils/narration';
import { playClickSFX } from '../../utils/audio';

export default function StoryPhase({ onComplete, audioEnabled }) {
  const [panelIndex, setPanelIndex] = useState(0);
  const { speak, stop } = useAudio(audioEnabled);

  const currentPanel = STORY_PANELS[panelIndex];

  useEffect(() => {
    speak(storyPanelNarration(panelIndex));
    return () => stop();
  }, [panelIndex, speak, stop]);

  const handleNext = () => {
    playClickSFX();
    if (panelIndex < STORY_PANELS.length - 1) {
      setPanelIndex(panelIndex + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    playClickSFX();
    if (panelIndex > 0) {
      setPanelIndex(panelIndex - 1);
    }
  };

  return (
    <div className="story-screen">
      <div className="story-card">
        {/* Top Media Image Container */}
        <div className="story-image-full">
          {currentPanel.image ? (
            <img
              src={currentPanel.image}
              alt={currentPanel.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block'
              }}
            />
          ) : (
            <div style={{ width: '100%', height: '190px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CubeStackDiagram
                length={currentPanel.length}
                width={currentPanel.width}
                height={currentPanel.height}
                cubeColor={currentPanel.cubeColor}
                animated
                size="story"
                showFormulaLabel={false}
              />
            </div>
          )}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '14px',
              background: 'rgba(10, 10, 46, 0.85)',
              border: '1px solid rgba(255,193,7,0.4)',
              borderRadius: '20px',
              padding: '6px 14px',
              fontSize: '0.95rem',
              fontWeight: 800,
              color: '#ffc107',
              backdropFilter: 'blur(8px)',
              fontFamily: 'Fredoka, sans-serif'
            }}
          >
            {currentPanel.icon} Scene {currentPanel.id}
          </div>
        </div>

        {/* Clean Story Content Area */}
        <div className="story-content">
          <h2 className="story-title">
            <strong>{currentPanel.title}</strong>
          </h2>

          <p className="story-body">
            <strong>{currentPanel.text}</strong>
          </p>

          <div className="story-highlight">
            🤔 <strong>{currentPanel.length} × {currentPanel.width} × {currentPanel.height} unit cubes</strong> – how many cubes in total?
          </div>

          <Mascot icon="🦉" mood="happy" message={`${currentPanel.speaker} is calculating the total volume!`} />
        </div>

        {/* Bottom Navigation Bar */}
        <div className="story-nav">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={panelIndex === 0}
            onClick={handlePrev}
          >
            ‹ Back
          </button>

          <div className="story-dots">
            <div className="story-dots-row">
              {STORY_PANELS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`story-dot ${i === panelIndex ? 'active' : ''}`}
                  onClick={() => {
                    playClickSFX();
                    setPanelIndex(i);
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)', fontWeight: 800, marginTop: '2px' }}>
              {panelIndex + 1} / {STORY_PANELS.length}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleNext}
          >
            {panelIndex < STORY_PANELS.length - 1 ? 'Next ›' : 'Simulate 🧪'}
          </button>
        </div>
      </div>
    </div>
  );
}

