import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import Mascot from '../shared/Mascot';
import { playClickSFX, playCorrectSFX, playIncorrectSFX, playRewardSFX } from '../../utils/audio';

/**
 * CubeQuiz Component
 * End-of-lesson interactive quiz testing Grade 5 Cube learning objectives.
 */
export default function CubeQuiz({ onRestartQuiz }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      question: 'How many faces, edges, and vertices does a 3D cube have?',
      options: [
        'A) 6 faces, 12 edges, 8 vertices',
        'B) 4 faces, 8 edges, 6 vertices',
        'C) 6 faces, 8 edges, 12 vertices',
        'D) 8 faces, 12 edges, 6 vertices'
      ],
      correctIndex: 0,
      explanation: 'Correct! A cube has 6 equal square faces, 12 straight edges, and 8 corner vertices.'
    },
    {
      id: 2,
      question: 'Which of the following formulas correctly calculates the Volume of a cube with side length s?',
      options: [
        'A) Volume = 6 × s²',
        'B) Volume = s × s × s (or s³)',
        'C) Volume = 4 × s',
        'D) Volume = s + s + s'
      ],
      correctIndex: 1,
      explanation: 'Bingo! Volume measures 3D space inside, so Volume = side × side × side = s³.'
    },
    {
      id: 3,
      question: 'What is the Surface Area of a cube with a side length of 2 cm?',
      options: [
        'A) 8 cm²',
        'B) 12 cm²',
        'C) 24 cm²',
        'D) 16 cm²'
      ],
      correctIndex: 2,
      explanation: 'Great job! 1 face area = 2 × 2 = 4 cm². Total Surface Area = 6 faces × 4 cm² = 24 cm².'
    },
    {
      id: 4,
      question: 'Why is a rectangular tissue box (23 cm × 12 cm × 8 cm) NOT considered a true cube?',
      options: [
        'A) It has no flat faces',
        'B) Its length, width, and height are NOT equal',
        'C) It has more than 12 edges',
        'D) It is a 2D shape'
      ],
      correctIndex: 1,
      explanation: 'Spot on! A true cube MUST have equal length, width, and height. Different side lengths make it a cuboid.'
    },
    {
      id: 5,
      question: 'A storage cube has a volume of 27 cm³. What is the side length of the cube?',
      options: [
        'A) 3 cm',
        'B) 9 cm',
        'C) 6 cm',
        'D) 4 cm'
      ],
      correctIndex: 0,
      explanation: 'Awesome! 3 × 3 × 3 = 27 cm³, so the side length is 3 cm!'
    }
  ];

  const current = quizQuestions[currentQuestionIndex];

  const handleSelectOption = (index) => {
    if (isAnswered) return;
    playClickSFX();
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswered) return;
    setIsAnswered(true);

    if (selectedOption === current.correctIndex) {
      playCorrectSFX();
      setScore(prev => prev + 1);
    } else {
      playIncorrectSFX();
    }
  };

  const handleNextQuestion = () => {
    playClickSFX();
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsCompleted(true);
      playRewardSFX();
      // Confetti celebration
      try {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      } catch (err) {
        console.log('Confetti error', err);
      }
    }
  };

  const handleRestart = () => {
    playClickSFX();
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsCompleted(false);
    onRestartQuiz && onRestartQuiz();
  };

  return (
    <div className="quiz-container" style={{ width: '100%', maxWidth: '750px', margin: '0 auto', padding: '10px' }}>
      
      {!isCompleted ? (
        <div className="glass-card" style={{ padding: '24px' }}>
          
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <span className="topic-badge" style={{ background: '#ffc107', color: '#000000', fontWeight: 800, padding: '4px 12px', borderRadius: '12px', fontSize: '0.92rem' }}>
              Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </span>
            <span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.85)', fontWeight: 800 }}>
              Score: {score} / {quizQuestions.length}
            </span>
          </div>

          {/* Question Text */}
          <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.5rem', color: '#ffffff', marginBottom: '22px', lineHeight: '1.45' }}>
            {current.question}
          </h3>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '22px' }}>
            {current.options.map((opt, i) => {
              let bg = 'rgba(255, 255, 255, 0.08)';
              let border = '1.5px solid rgba(255, 255, 255, 0.25)';
              let color = '#ffffff';

              if (selectedOption === i) {
                bg = '#ffc107';
                color = '#000000';
              }

              if (isAnswered) {
                if (i === current.correctIndex) {
                  bg = 'rgba(16, 185, 129, 0.3)';
                  border = '2px solid #10b981';
                  color = '#6ee7b7';
                } else if (selectedOption === i) {
                  bg = 'rgba(239, 68, 68, 0.3)';
                  border = '2px solid #ef4444';
                  color = '#fca5a5';
                }
              }

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectOption(i)}
                  style={{
                    padding: '16px 20px',
                    borderRadius: '14px',
                    background: bg,
                    border: border,
                    color: color,
                    textAlign: 'left',
                    fontWeight: 800,
                    fontSize: '1.15rem',
                    cursor: isAnswered ? 'default' : 'pointer',
                    transition: 'all 0.2s ease',
                    lineHeight: '1.4'
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Submit / Next Buttons & Explanation */}
          {!isAnswered ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmitAnswer}
              disabled={selectedOption === null}
              style={{ width: '100%', padding: '16px', fontSize: '1.15rem' }}
            >
              Submit Answer ✨
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: selectedOption === current.correctIndex ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                  border: `1.5px solid ${selectedOption === current.correctIndex ? '#10b981' : '#ef4444'}`,
                  color: selectedOption === current.correctIndex ? '#6ee7b7' : '#fca5a5',
                  fontSize: '1.08rem',
                  fontWeight: 700,
                  lineHeight: 1.5
                }}
              >
                {current.explanation}
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleNextQuestion}
                style={{ width: '100%', padding: '16px', fontSize: '1.15rem', background: '#10b981' }}
              >
                {currentQuestionIndex < quizQuestions.length - 1 ? 'Next Question ➔' : 'View Final Score 🏆'}
              </button>
            </div>
          )}

        </div>
      ) : (
        /* QUIZ COMPLETED CELEBRATION CARD */
        <div className="glass-card" style={{ padding: '36px', textAlign: 'center', border: '2px solid #ffc107' }}>
          <div style={{ fontSize: '4.5rem', marginBottom: '12px' }} className="animate-pop">
            🏆
          </div>

          <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '2.5rem', color: '#ffc107', margin: '0 0 12px 0' }}>
            Quiz Completed!
          </h2>

          <Mascot
            icon="🦉"
            mood="celebrating"
            message={`You scored ${score} out of ${quizQuestions.length}! You are officially a Cube Geometry Expert!`}
          />

          <div
            style={{
              margin: '22px 0',
              padding: '18px 24px',
              borderRadius: '16px',
              background: 'rgba(255, 193, 7, 0.18)',
              border: '1.5px solid rgba(255, 193, 7, 0.5)',
              display: 'inline-block'
            }}
          >
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff' }}>
              🥇 Badge Unlocked: <span style={{ color: '#ffc107' }}>Cube Master Champion</span>
            </div>
            <div style={{ fontSize: '0.98rem', color: 'rgba(255,255,255,0.9)', marginTop: '6px', fontWeight: 600 }}>
              Awarded for mastering cube properties, surface area, and volume formulas!
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={handleRestart}
            style={{ marginTop: '12px' }}
          >
            Retake Quiz 🔄
          </button>
        </div>
      )}

    </div>
  );
}
