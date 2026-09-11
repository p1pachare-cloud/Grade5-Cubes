import React, { useState } from 'react';
import Mascot from '../shared/Mascot';
import CubeCanvas3D from '../three/CubeCanvas3D';
import { playClickSFX, playCorrectSFX, playIncorrectSFX } from '../../utils/audio';

/**
 * GuidedLesson Component
 * Step-by-step interactive walkthrough explaining core cube concepts one by one.
 * Asks the student to interact before advancing.
 */
export default function GuidedLesson({ onCompleteLesson }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [interactiveState, setInteractiveState] = useState({
    sideLength: 3,
    showFaces: false,
    showEdges: false,
    showVertices: false,
    isNetUnfolded: false
  });

  const steps = [
    {
      id: 'step1',
      title: 'Step 1: Anatomy of a Cube',
      icon: '🔍',
      prompt: 'A cube is a 3D shape with 6 equal square faces, 12 edges, and 8 corner vertices.',
      question: 'How many total corner vertices does a cube have?',
      correctAnswer: '8',
      explanation: 'Correct! A cube has exactly 8 corner points (vertices) where 3 edges meet.',
      hint: 'Look at the glowing red dots at every corner!',
      setupAction: () => setInteractiveState({ sideLength: 3, showFaces: true, showEdges: true, showVertices: true, isNetUnfolded: false })
    },
    {
      id: 'step2',
      title: 'Step 2: Cube vs. Cuboid',
      icon: '📦',
      prompt: 'Every cube is a 3D shape, but NOT every box is a cube! A tissue box has rectangular faces of different sizes (a cuboid). A true cube MUST have 6 identical square faces where length = width = height.',
      question: 'Which object is a TRUE cube?',
      options: ['🧻 Rectangular Tissue Box', '🎲 Playing Die', '🥫 Soda Can', '🏀 Basketball'],
      correctAnswer: '🎲 Playing Die',
      explanation: 'Awesome! A standard die is a true cube because all 6 of its square faces are completely equal!',
      hint: 'A cube has equal length, width, and height.',
      setupAction: () => setInteractiveState({ sideLength: 4, showFaces: true, showEdges: false, showVertices: false, isNetUnfolded: false })
    },
    {
      id: 'step3',
      title: 'Step 3: Surface Area (6 × side²)',
      icon: '🎨',
      prompt: 'When you unfold a cube into a 2D net, you see 6 identical squares! If 1 square face has an area of side × side, the total Surface Area is 6 × side².',
      question: 'If a cube has a side length of 3 cm, what is its total Surface Area in cm²?',
      correctAnswer: '54',
      explanation: 'Spot on! Each face area = 3 × 3 = 9 cm². Since there are 6 faces, Surface Area = 6 × 9 = 54 cm²!',
      hint: 'First calculate 3 × 3 = 9, then multiply by 6.',
      setupAction: () => setInteractiveState({ sideLength: 3, showFaces: false, showEdges: false, showVertices: false, isNetUnfolded: true })
    },
    {
      id: 'step4',
      title: 'Step 4: Volume of a Cube (side³)',
      icon: '🧊',
      prompt: 'Volume measures how much 3D space is inside the cube — how many 1 cm³ unit blocks fit inside! Formula: Volume = side × side × side (or side³).',
      question: 'If a cube has a side length of 4 cm, what is its Volume in cm³?',
      correctAnswer: '64',
      explanation: 'Bingo! Volume = 4 × 4 × 4 = 64 cm³. That means 64 tiny 1 cm³ unit cubes fill it completely!',
      hint: 'Multiply 4 × 4 × 4.',
      setupAction: () => setInteractiveState({ sideLength: 4, showFaces: false, showEdges: true, showVertices: false, isNetUnfolded: false })
    },
    {
      id: 'step5',
      title: 'Step 5: Real-World Box Builder',
      icon: '🚀',
      prompt: 'Wei Ming wants to send a gift in a cube-shaped shipping box with a side length of 5 cm. Let’s calculate how much wrapping paper and space he needs!',
      question: 'What is the volume of a 5 cm cube gift box?',
      correctAnswer: '125',
      explanation: 'Fantastic job! 5 × 5 × 5 = 125 cm³. You have completed all 5 steps of the Guided Lesson!',
      hint: 'Calculate 5 × 5 × 5.',
      setupAction: () => setInteractiveState({ sideLength: 5, showFaces: true, showEdges: true, showVertices: true, isNetUnfolded: false })
    }
  ];

  const current = steps[currentStep];

  const handleSelectOption = (opt) => {
    setUserAnswer(opt);
  };

  const handleCheckAnswer = () => {
    playClickSFX();
    const isCorrect = String(userAnswer).trim().toLowerCase() === String(current.correctAnswer).trim().toLowerCase();

    if (isCorrect) {
      playCorrectSFX();
      setFeedback({ isCorrect: true, text: current.explanation });
    } else {
      playIncorrectSFX();
      setFeedback({ isCorrect: false, text: `Not quite! ${current.hint}` });
    }
  };

  const handleNextStep = () => {
    playClickSFX();
    setFeedback(null);
    setUserAnswer('');
    if (currentStep < steps.length - 1) {
      const nextIdx = currentStep + 1;
      setCurrentStep(nextIdx);
      steps[nextIdx].setupAction && steps[nextIdx].setupAction();
    } else {
      onCompleteLesson && onCompleteLesson();
    }
  };

  return (
    <div className="guided-lesson-container" style={{ width: '100%', maxWidth: '1050px', margin: '0 auto', padding: '10px' }}>
      
      {/* Top Stepper Header */}
      <div className="glass-card" style={{ padding: '14px 20px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.6rem', color: '#ffc107', margin: 0 }}>
            🧭 Guided Interactive Lesson
          </h2>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem', marginTop: '2px' }}>
            Step {currentStep + 1} of {steps.length}: {current.title}
          </div>
        </div>

        {/* Stepper Dots */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {steps.map((st, i) => (
            <div
              key={st.id}
              onClick={() => {
                playClickSFX();
                setCurrentStep(i);
                setFeedback(null);
                setUserAnswer('');
                st.setupAction && st.setupAction();
              }}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: i === currentStep ? '#ffc107' : i < currentStep ? '#10b981' : 'rgba(255,255,255,0.15)',
                color: i === currentStep ? '#000000' : '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                border: i === currentStep ? '2px solid #ffffff' : 'none'
              }}
              title={st.title}
            >
              {i < currentStep ? '✓' : i + 1}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* LEFT COLUMN: 3D Interactive Model Visualizer */}
        <div className="glass-card" style={{ padding: '12px', height: '420px', display: 'flex', flexDirection: 'column' }}>
          <CubeCanvas3D
            sideLength={interactiveState.sideLength}
            showFaces={interactiveState.showFaces}
            showEdges={interactiveState.showEdges}
            showVertices={interactiveState.showVertices}
            isNetUnfolded={interactiveState.isNetUnfolded}
            rotationSpeed={0.3}
          />
        </div>

        {/* RIGHT COLUMN: Interactive Lesson & Question Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          
          <Mascot icon="🦉" mood="happy" message={current.prompt} />

          <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #38bdf8' }}>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#38bdf8', marginTop: 0, marginBottom: '14px', fontSize: '1.35rem', lineHeight: 1.35 }}>
              {current.icon} {current.question}
            </h3>

            {/* Input Type A: Multiple Choice Options */}
            {current.options ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                {current.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(opt)}
                    style={{
                      padding: '14px 18px',
                      borderRadius: '12px',
                      background: userAnswer === opt ? '#ffc107' : 'rgba(255,255,255,0.08)',
                      color: userAnswer === opt ? '#000000' : '#ffffff',
                      border: '1.5px solid rgba(255,255,255,0.25)',
                      textAlign: 'left',
                      fontWeight: 800,
                      cursor: 'pointer',
                      fontSize: '1.1rem',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              /* Input Type B: Text / Number Input */
              <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                <input
                  type="number"
                  placeholder="Type answer..."
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '14px 18px',
                    borderRadius: '12px',
                    border: '1.5px solid rgba(255,255,255,0.35)',
                    background: 'rgba(0,0,0,0.3)',
                    color: '#ffffff',
                    fontSize: '1.25rem',
                    fontWeight: 800
                  }}
                />
              </div>
            )}

            {/* Submit & Next Action Buttons */}
            {!feedback ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleCheckAnswer}
                disabled={!userAnswer}
                style={{ width: '100%', padding: '14px', fontSize: '1.1rem' }}
              >
                Check Answer ✨
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    background: feedback.isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    border: `1.5px solid ${feedback.isCorrect ? '#10b981' : '#ef4444'}`,
                    color: feedback.isCorrect ? '#6ee7b7' : '#fca5a5',
                    fontSize: '1.05rem',
                    lineHeight: '1.45',
                    fontWeight: 700
                  }}
                >
                  {feedback.text}
                </div>

                {feedback.isCorrect ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleNextStep}
                    style={{ width: '100%', padding: '14px', fontSize: '1.1rem', background: '#10b981' }}
                  >
                    {currentStep < steps.length - 1
                      ? 'Continue to Next Step ➔'
                      : 'Complete Guided Lesson 🎉'}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleTryAgain}
                    style={{ width: '100%', padding: '14px', fontSize: '1.1rem', background: '#ffc107', color: '#000000', fontWeight: 800 }}
                  >
                    Try Again 🔄
                  </button>
                )}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
