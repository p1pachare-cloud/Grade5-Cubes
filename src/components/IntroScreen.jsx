import React from 'react';
import Mascot from './shared/Mascot';

export default function IntroScreen({ onStart }) {
  return (
    <div className="intro-screen">
      <div className="intro-badge">
        ✨ Intellia Global • Grade 5 Math
      </div>

      <h1 className="intro-title">
        <span className="title-main" style={{ display: 'block' }}>Cubes & Volume</span>
        <span className="title-sub" style={{ display: 'block', marginTop: '6px' }}>Building with Unit Cubes!</span>
      </h1>

      <Mascot icon="🦉" mood="happy" message="Let's master building with unit cubes and volume formulas! 🧊" />

      <div className="intro-journey-map">
        {[
          { step: 'Wonder', icon: '🤔', desc: 'A math mystery!' },
          { step: 'Story', icon: '📖', desc: 'The shipping crate' },
          { step: 'Simulate', icon: '🧪', desc: 'Build layer by layer' },
          { step: 'Play', icon: '🎮', desc: '100 challenges' },
          { step: 'Reflect', icon: '📓', desc: 'Quiz & review' }
        ].map((item, i) => (
          <div key={i} className="glass-card intro-journey-step">
            <span className="step-icon">{item.icon}</span>
            <div className="step-label">{item.step}</div>
            <div className="step-desc">{item.desc}</div>
          </div>
        ))}
      </div>

      <button type="button" onClick={onStart} className="btn btn-primary btn-lg" style={{ marginTop: '8px' }}>
        🚀 Begin Your Journey!
      </button>

      <div className="intro-feature-cards">
        <div className="glass-card intro-feature-card">🎯 100 Questions</div>
        <div className="glass-card intro-feature-card">🧊 Unit Cubes</div>
        <div className="glass-card intro-feature-card">🏆 Badges & XP</div>
      </div>
    </div>
  );
}
