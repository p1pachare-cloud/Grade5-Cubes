export const BADGES = [
  {
    id: 'cube_explorer',
    label: '🏅 Cube Explorer',
    description: 'Complete Wonder and Story phases',
    condition: (s) => s.phaseComplete?.wonder && s.phaseComplete?.story,
  },
  {
    id: 'cube_builder',
    label: '🥈 Cube Builder',
    description: 'Complete all 3 Simulation stations',
    condition: (s) => s.simStationsComplete?.every(Boolean),
  },
  {
    id: 'volume_champion',
    label: '🥇 Volume Champion',
    description: 'Score 80%+ in Practice phase',
    condition: (s) => {
      const totalCorrect = s.worldScores?.reduce((sum, ws) => sum + (ws || 0), 0) || 0;
      return totalCorrect >= 80;
    },
  },
  {
    id: 'perfect_stack',
    label: '💎 Perfect Stack',
    description: 'Score 10/10 in any world',
    condition: (s) => s.worldScores?.some(ws => ws === 10),
  },
  {
    id: 'streak_star',
    label: '🔥 Streak Star',
    description: 'Achieve a streak of 10 consecutive correct answers',
    condition: (s) => s.maxStreak >= 10,
  },
  {
    id: 'full_journey',
    label: '🌟 Full Journey',
    description: 'Complete all 5 phases',
    condition: (s) => Object.values(s.phaseComplete || {}).length >= 5 && Object.values(s.phaseComplete || {}).every(Boolean),
  },
  {
    id: 'sharp_eye',
    label: '🎯 Sharp Eye',
    description: 'Complete Station B without any wrong selection',
    condition: (s) => s.stationBPerfect === true,
  },
  {
    id: 'world_traveler',
    label: '🌍 World Traveler',
    description: 'Complete all 10 country-themed worlds',
    condition: (s) => (s.worldsStamped?.length || 0) >= 10,
  },
  {
    id: 'cube_master',
    label: '🧊 Cube Master',
    description: 'Answer 5 cube-only (s³) questions correctly',
    condition: (s) => (s.cubeSideCorrect || 0) >= 5,
  },
];

export function checkBadges(state) {
  return BADGES
    .filter(b => !state.badges.includes(b.id) && b.condition(state))
    .map(b => b.id);
}
