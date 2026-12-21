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
};

export type GameActions = {
  onFlip: (id: string) => void;
  onCheckPair: () => void;
  onRestart: () => void;
  onTogglePause: () => void;
};
