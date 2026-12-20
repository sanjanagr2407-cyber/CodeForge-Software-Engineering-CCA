import { Challenge, Difficulty, WeeklyDuel } from '../types';

export const BASE_STARTING_ELO = 1000;
export const QUESTION_SOLVE_EXP = 100;
export const PRACTICE_REPEAT_EXP = 25;
export const STREAK_ELO_PER_DAY = 15;
export const EXP_TO_ELO_DIVISOR = 4;

export const DIFFICULTY_ELO_MAP: Record<Difficulty, number> = {
  Foundations: 100,
  Intermediate: 250,
  Advanced: 500,
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  Foundations: 'Beginner',
  Intermediate: 'Intermediate',
  Advanced: 'Difficult',
};

export function getDifficultyElo(difficulty: Difficulty): number {
  return DIFFICULTY_ELO_MAP[difficulty];
}

export function getDifficultyLabel(difficulty: Difficulty): string {
  return DIFFICULTY_LABELS[difficulty];
}

export interface EloBreakdown {
  baseElo: number;
  difficultyElo: number;
  expBonusElo: number;
  streakElo: number;
  duelElo: number;
  finalElo: number;
  solvedCounts: {
    beginner: number;
    intermediate: number;
    difficult: number;
  };
}

export interface EloCalculationInput {
  completedChallengeIds: string[];
  challenges: Challenge[];
  xp: number;
  streakDays: number;
  wonDuelIds: string[];
  duels: WeeklyDuel[];
}

export function calculateFinalEloBreakdown({
  completedChallengeIds,
  challenges,
  xp,
  streakDays,
  wonDuelIds,
  duels,
}: EloCalculationInput): EloBreakdown {
  let difficultyElo = 0;
  const solvedCounts = {
    beginner: 0,
    intermediate: 0,
    difficult: 0,
  };

  for (const id of completedChallengeIds) {
    const ch = challenges.find((c) => c.id === id);
    if (!ch) continue;
    difficultyElo += getDifficultyElo(ch.difficulty);
    if (ch.difficulty === 'Foundations') solvedCounts.beginner += 1;
    else if (ch.difficulty === 'Intermediate') solvedCounts.intermediate += 1;
    else if (ch.difficulty === 'Advanced') solvedCounts.difficult += 1;
  }

  const expBonusElo = Math.floor(Math.max(0, xp) / EXP_TO_ELO_DIVISOR);
  const streakElo = Math.max(0, streakDays) * STREAK_ELO_PER_DAY;

  let duelElo = 0;
  for (const duelId of wonDuelIds) {
    const duel = duels.find((d) => d.id === duelId);
    if (duel) duelElo += duel.eloStake;
  }

  const finalElo =
    BASE_STARTING_ELO + difficultyElo + expBonusElo + streakElo + duelElo;

  return {
    baseElo: BASE_STARTING_ELO,
    difficultyElo,
    expBonusElo,
    streakElo,
    duelElo,
    finalElo,
    solvedCounts,
  };
}
