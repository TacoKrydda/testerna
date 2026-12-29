import type { Difficulty } from "../types/game";

export const PAIR_CHECK_DELAY = 800;

export const DEFAULT_DIFFICULTY: Difficulty = "easy";

export const DIFFICULTY_PAIRS: Record<Difficulty, number> = {
  easy: 6,
  medium: 8,
  hard: 12,
};
