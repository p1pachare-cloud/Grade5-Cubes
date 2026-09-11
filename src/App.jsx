import React, { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import ProgressMap from './components/ProgressMap';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/phases/WonderPhase';
import StoryPhase from './components/phases/StoryPhase';
import SimulatePhase from './components/phases/SimulatePhase';
import PlayPhase from './components/phases/PlayPhase';
import ReflectPhase from './components/phases/ReflectPhase';
import FloatingNumbers from './components/FloatingNumbers';
import ExitModal from './components/shared/ExitModal';
import BadgePanel from './components/gamification/BadgePanel';
import BottomNavBar from './components/gamification/BottomNavBar';
import { playClickSFX } from './utils/audio';

export default function App() {
  const { state, dispatch } = useGameState();
  const [showExitModal, setShowExitModal] = useState(false);
  const [showBadgePanel, setShowBadgePanel] = useState(false);

  const handleNextPhase = (next) => {
    playClickSFX();
    dispatch({ type: 'SET_PHASE', payload: next });
  };

  const handleAnswerStats = (isCorrect, xpEarned, worldIndex) => {
    dispatch({
      type: 'RECORD_ANSWER',
      payload: { isCorrect, xpEarned, worldIndex }
    });
  };

  const handleConfirmExit = () => {
    setShowExitModal(false);
    handleNextPhase('intro');
  };

  return (
    <div className="app-container">
      <FloatingNumbers />

      {/* Top 5-Phase Navigation Header Bar matching Grade 5 Time Interval flow */}
      <ProgressMap
        currentPhase={state.currentPhase}
        onSelectPhase={(phase) => handleNextPhase(phase)}
        phaseComplete={state.phaseComplete}
        audioEnabled={state.audioEnabled}
        onToggleAudio={() => dispatch({ type: 'TOGGLE_AUDIO' })}
      />

      {/* Main Expedition Viewport */}
      <main className="phase-viewport">
        {state.currentPhase === 'intro' && (
          <IntroScreen
            onStart={() => handleNextPhase('wonder')}
            onSelectPhase={(phase) => handleNextPhase(phase)}
          />
        )}

        {state.currentPhase === 'wonder' && (
          <WonderPhase
            onComplete={() => handleNextPhase('story')}
            audioEnabled={state.audioEnabled}
          />
        )}

        {state.currentPhase === 'story' && (
          <StoryPhase
            onComplete={() => handleNextPhase('simulate')}
            audioEnabled={state.audioEnabled}
          />
        )}

        {state.currentPhase === 'simulate' && (
          <SimulatePhase
            onComplete={() => handleNextPhase('play')}
            audioEnabled={state.audioEnabled}
          />
        )}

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
      </main>

      {/* Bottom Gamification Status Bar */}
      <BottomNavBar
        xp={state.xp}
        streak={state.streak}
        badges={state.badges}
        audioEnabled={state.audioEnabled}
        onToggleAudio={() => dispatch({ type: 'TOGGLE_AUDIO' })}
        onOpenBadges={() => setShowBadgePanel(true)}
      />

      {/* Exit Modal */}
      {showExitModal && (
        <ExitModal
          onConfirm={handleConfirmExit}
          onCancel={() => {
            playClickSFX();
            setShowExitModal(false);
          }}
        />
      )}

      {/* Badges Panel Overlay */}
      {showBadgePanel && (
        <BadgePanel
          unlockedBadgeIds={state.badges}
          onClose={() => setShowBadgePanel(false)}
        />
      )}
    </div>
  );
}
