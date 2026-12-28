import type { Difficulty } from "./game";

export type GameResult = {
  attempts: number;
  elapsedTime: number;
  difficulty: Difficulty;
};
