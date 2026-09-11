import React, { useState, useEffect } from 'react';
import WorldMap from '../gamification/WorldMap';
import QuestionRenderer from '../quiz/QuestionRenderer';
import FeedbackOverlay from '../shared/FeedbackOverlay';
import { calcXP } from '../../utils/scoring';
import { useAudio } from '../../hooks/useAudio';
import { correctFeedbackNarration, incorrectFeedbackNarration, questionNarration } from '../../utils/narration';
import { playCorrectSFX, playIncorrectSFX, playClickSFX } from '../../utils/audio';

export default function PlayPhase({ onComplete, audioEnabled, questionSet = [], onUpdateStats }) {
  const [currentWorldIndex, setCurrentWorldIndex] = useState(0);
  const [questionIndexInWorld, setQuestionIndexInWorld] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const { speak, stop } = useAudio(audioEnabled);

  const currentWorldQuestions = questionSet.filter(q => q.world === currentWorldIndex);
  const currentQuestion = currentWorldQuestions[questionIndexInWorld] || questionSet[0];

  useEffect(() => {
    if (currentQuestion && !feedback) {
      speak(questionNarration(currentQuestion));
    }
    return () => stop();
  }, [currentQuestion, feedback, speak, stop]);

  const handleAnswerSubmit = (userAnswer) => {
    const isCorrect = String(userAnswer).trim().toLowerCase() === String(currentQuestion.correctAnswer).trim().toLowerCase();
    const xpEarned = isCorrect ? calcXP(1, 0, 0) : 0;

    if (isCorrect) {
      playCorrectSFX();
      speak(correctFeedbackNarration());
    } else {
      playIncorrectSFX();
      speak(incorrectFeedbackNarration());
    }

    setFeedback({
      isCorrect,
      explanation: currentQuestion.explanation,
      xpEarned
    });

    onUpdateStats && onUpdateStats(isCorrect, xpEarned, currentWorldIndex);
  };

  const handleContinue = () => {
    playClickSFX();
    setFeedback(null);
    if (questionIndexInWorld < currentWorldQuestions.length - 1) {
      setQuestionIndexInWorld(questionIndexInWorld + 1);
    } else if (currentWorldIndex < 9) {
      setCurrentWorldIndex(currentWorldIndex + 1);
      setQuestionIndexInWorld(0);
    } else {
      onComplete();
    }
  };

  const handleTryAgain = () => {
    playClickSFX();
    setFeedback(null);
  };

  return (
    <div className="play-screen" style={{ width: '100%', maxWidth: '640px', margin: '0 auto' }}>
      <WorldMap
        worldScores={Array(10).fill(7)}
        currentWorld={currentWorldIndex}
        onSelectWorld={(wIdx) => {
          playClickSFX();
          setCurrentWorldIndex(wIdx);
          setQuestionIndexInWorld(0);
        }}
      />

      <div className="glass-card question-card" style={{ width: '100%', padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div className="topic-badge">
            <strong>World {currentWorldIndex + 1} • Question {questionIndexInWorld + 1}</strong>
          </div>
          <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', fontWeight: 700 }}>
            {questionIndexInWorld + 1} / {currentWorldQuestions.length || 10}
          </span>
        </div>

        {currentQuestion && (
          <QuestionRenderer
            question={currentQuestion}
            audioEnabled={audioEnabled}
            onAnswer={handleAnswerSubmit}
          />
        )}
      </div>

      {feedback && (
        <FeedbackOverlay
          isCorrect={feedback.isCorrect}
          explanation={feedback.explanation}
          xpEarned={feedback.xpEarned}
          onContinue={handleContinue}
          onTryAgain={handleTryAgain}
        />
      )}
    </div>
  );
}

