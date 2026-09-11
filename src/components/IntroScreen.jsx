import React from 'react';
import Mascot from './shared/Mascot';
import { playClickSFX } from '../utils/audio';

export default function IntroScreen({ onStart, onSelectPhase }) {
  const steps = [
    { id: 'wonder', step: 'Wonder', icon: '🤔', desc: 'A math mystery!' },
    { id: 'story', step: 'Story', icon: '📖', desc: 'The shipping crate' },
    { id: 'simulate', step: 'Simulate', icon: '🧪', desc: '3D Lab & Stations' },
    { id: 'play', step: 'Practice', icon: '🎮', desc: '100 World Challenges' },
    { id: 'reflect', step: 'Reflect', icon: '📓', desc: 'Passport & Review' }
  ];

  const handleStart = () => {
    playClickSFX();
    onStart();
  };

  const handleStepClick = (phaseId) => {
    playClickSFX();
    if (onSelectPhase) {
      onSelectPhase(phaseId);
    } else {
      onStart();
    }
  };

  return (
    <div className="intro-screen">
      <div className="intro-badge">
        <strong>Grade 5 Interactive Math</strong>
      </div>

      <h1 className="intro-title">
        <span className="title-main" style={{ display: 'block' }}><strong>3D Cubes & Volume Lab</strong></span>
        <span className="title-sub" style={{ display: 'block', marginTop: '6px' }}><strong>Explore Geometry, Surface Area & Volume!</strong></span>
      </h1>

      <Mascot icon="🦉" mood="happy" message="Welcome! Let's explore 3D cubes, discover faces, edges & vertices, and build real packaging boxes with Wei Ming! 🧊" />

      <div className="intro-journey-map" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', width: '100%', maxWidth: '950px' }}>
        {steps.map((item) => (
          <div
            key={item.id}
            className="glass-card intro-journey-step"
            onClick={() => handleStepClick(item.id)}
            style={{ cursor: 'pointer', transition: 'transform 0.2s ease, border-color 0.2s ease' }}
          >
            <span className="step-icon">{item.icon}</span>
            <div className="step-label"><strong>{item.step}</strong></div>
            <div className="step-desc">{item.desc}</div>
          </div>
        ))}
      </div>

      <button type="button" onClick={handleStart} className="btn btn-primary btn-lg" style={{ marginTop: '14px' }}>
        🚀 Begin Your Journey!
      </button>

      <div className="intro-feature-cards">
        <div className="glass-card intro-feature-card">🧊 <strong>WebGL 3D Orbit</strong></div>
        <div className="glass-card intro-feature-card">📄 <strong>2D Net Unfolding</strong></div>
        <div className="glass-card intro-feature-card">🎨 <strong>6s² & s³ Formulas</strong></div>
      </div>
    </div>
  );
}
