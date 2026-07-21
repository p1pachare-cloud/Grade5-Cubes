import { useReducer, useEffect } from 'react';
import { checkBadges } from '../utils/badgeEngine';
import { calcXP } from '../utils/scoring';
import { QUESTION_BANK } from '../data/questionBank';
import { generateSessionQuestions } from '../utils/shuffle';

export const INITIAL_STATE = {
  currentPhase: 'intro', // 'intro', 'wonder', 'story', 'simulate', 'play', 'reflect'
  currentWorld: 0,
  xp: 0,
  streak: 0,
  maxStreak: 0,
  worldScores: Array(10).fill(null),
  badges: [],
  audioEnabled: true,
  questionBank: QUESTION_BANK,
  activeQuestions: [],
  phaseComplete: {
    wonder: false,
    story: false,
    simulate: false,
    play: false,
    reflect: false
  },
  simStationsComplete: [false, false, false],
  worldsStamped: []
};

function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_PHASE': {
      const nextPhase = action.payload;
      const phaseComplete = { ...state.phaseComplete };
      if (state.currentPhase !== 'intro') {
        phaseComplete[state.currentPhase] = true;
      }
      return { ...state, currentPhase: nextPhase, phaseComplete };
    }
    case 'SET_WORLD':
      return { ...state, currentWorld: action.payload };

    case 'TOGGLE_AUDIO':
      return { ...state, audioEnabled: !state.audioEnabled };

    case 'RECORD_ANSWER': {
      const { isCorrect, xpEarned, worldIndex } = action.payload;
      const newStreak = isCorrect ? state.streak + 1 : 0;
      const newMaxStreak = Math.max(state.maxStreak, newStreak);
      const newXP = state.xp + xpEarned;

      const newScores = [...state.worldScores];
      if (newScores[worldIndex] === null) newScores[worldIndex] = 0;
      if (isCorrect) newScores[worldIndex] += 1;

      const worldsStamped = [...state.worldsStamped];
      if (newScores[worldIndex] >= 5 && !worldsStamped.includes(worldIndex)) {
        worldsStamped.push(worldIndex);
      }

      const tempState = {
        ...state,
        xp: newXP,
        streak: newStreak,
        maxStreak: newMaxStreak,
        worldScores: newScores,
        worldsStamped
      };

      const newBadges = checkBadges(tempState);

      return {
        ...tempState,
        badges: [...state.badges, ...newBadges]
      };
    }

    case 'RESTART_EXPEDITION':
      return {
        ...INITIAL_STATE,
        activeQuestions: generateSessionQuestions(QUESTION_BANK)
      };

    case 'INIT_QUESTIONS':
      return {
        ...state,
        activeQuestions: action.payload
      };

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);

  useEffect(() => {
    dispatch({ type: 'INIT_QUESTIONS', payload: generateSessionQuestions(QUESTION_BANK) });
  }, []);

  return { state, dispatch };
}
