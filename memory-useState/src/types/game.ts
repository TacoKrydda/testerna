import type { Highscores } from "./highscore";

export type Card = {
  id: string;
  pairId: string;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
};

export type GameState = {
  cards: Card[];
  selectedIds: string[];
  attempts: number;
  isPaused: boolean;
  elapsedTime: number;
  difficulty: Difficulty;
  highscores: Highscores;
};

export type GameActions = {
  onFlip: (id: string) => void;
  onRestart: () => void;
  onTogglePause: () => void;
  onChangeDifficulty: (difficulty: Difficulty) => void;
};

export type Difficulty = "easy" | "medium" | "hard";
