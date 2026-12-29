import type { GameResult } from "./result";
import type { Difficulty } from "./game";

export type HighscoreEntry = GameResult & {
  id: string;
  createdAt: string;
};

export type Highscores = Record<Difficulty, HighscoreEntry[]>;
