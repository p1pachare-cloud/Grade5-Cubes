import React from 'react';
import { useGameState } from './hooks/useGameState';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/phases/WonderPhase';
import StoryPhase from './components/phases/StoryPhase';
import SimulatePhase from './components/phases/SimulatePhase';
import PlayPhase from './components/phases/PlayPhase';
import ReflectPhase from './components/phases/ReflectPhase';
import FloatingNumbers from './components/FloatingNumbers';

export default function App() {
  const { state, dispatch } = useGameState();

  const handleNextPhase = (next) => {
    dispatch({ type: 'SET_PHASE', payload: next });
  };

  const handleAnswerStats = (isCorrect, xpEarned, worldIndex) => {
    dispatch({
      type: 'RECORD_ANSWER',
      payload: { isCorrect, xpEarned, worldIndex }
    });
  };

  const phases = [
    { id: 'wonder', label: 'Wonder', icon: '🤔' },
    { id: 'story', label: 'Story', icon: '📖' },
    { id: 'simulate', label: 'Simulate', icon: '🧪' },
    { id: 'play', label: 'Play', icon: '🎮' },
    { id: 'reflect', label: 'Reflect', icon: '📓' }
  ];

  return (
    <div className="app-container">
      <FloatingNumbers />

      {/* Top Left Home Button (Shown only in sub-phases) */}
      {state.currentPhase !== 'intro' && (
        <button
          type="button"
          className="home-btn"
          onClick={() => handleNextPhase('intro')}
          title="Return to Home"
        >
          🏠
        </button>
      )}

      {/* Top Right Audio Toggle Button */}
      <button
        type="button"
        className="audio-toggle-btn"
        onClick={() => dispatch({ type: 'TOGGLE_AUDIO' })}
        title={state.audioEnabled ? 'Audio Enabled' : 'Audio Muted'}
      >
        {state.audioEnabled ? '🔊' : '🔇'}
      </button>

      {/* Top Journey Stepper Bar (Shown only in sub-phases) */}
      {state.currentPhase !== 'intro' && (
        <div className="journey-bar">
          {phases.map((p, idx) => {
            const isActive = state.currentPhase === p.id;
            return (
              <React.Fragment key={p.id}>
                {idx > 0 && <div className="journey-connector" />}
                <button
                  type="button"
                  className={`journey-step ${isActive ? 'active' : ''}`}
                  onClick={() => handleNextPhase(p.id)}
                >
                  <span className="journey-step-icon">{p.icon}</span>
                  <span className="journey-step-label">{p.label}</span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* Main Viewport or Intro Screen */}
      {state.currentPhase === 'intro' ? (
        <IntroScreen onStart={() => handleNextPhase('wonder')} />
      ) : (
        <div className="phase-viewport">
          {state.currentPhase === 'wonder' && <WonderPhase onComplete={() => handleNextPhase('story')} audioEnabled={state.audioEnabled} />}
          {state.currentPhase === 'story' && <StoryPhase onComplete={() => handleNextPhase('simulate')} audioEnabled={state.audioEnabled} />}
          {state.currentPhase === 'simulate' && <SimulatePhase onComplete={() => handleNextPhase('play')} audioEnabled={state.audioEnabled} />}
          {state.currentPhase === 'play' && (
            <PlayPhase
              onComplete={() => handleNextPhase('reflect')}
              audioEnabled={state.audioEnabled}
              questionSet={state.activeQuestions}
              onUpdateStats={handleAnswerStats}
            />
          )}
          {state.currentPhase === 'reflect' && (
            <ReflectPhase
              onRestart={() => dispatch({ type: 'RESTART_EXPEDITION' })}
              audioEnabled={state.audioEnabled}
              userStats={{ xp: state.xp, streak: state.streak }}
            />
          )}
        </div>
      )}
    </div>
  );
}
