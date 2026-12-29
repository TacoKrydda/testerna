import type { Card } from "../types/game";

export function isGameFinished(cards: Card[]): boolean {
  return cards.length > 0 && cards.every((card) => card.isMatched);
}
