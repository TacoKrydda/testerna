import type { Card, Difficulty } from "../types/game";
import { DEFAULT_DIFFICULTY, DIFFICULTY_PAIRS } from "../constants/game";

const symbols = [
  "🍎",
  "🚀",
  "🐱",
  "🌈",
  "⚽",
  "🍕",
  "🎮",
  "🎵",
  "🐶",
  "🍌",
  "⭐",
  "🚗",
];

// Fast ordning för reproducerbara tester.
export function createCards(
  difficulty: Difficulty = DEFAULT_DIFFICULTY,
): Card[] {
  return symbols.slice(0, DIFFICULTY_PAIRS[difficulty]).flatMap((symbol, i) => {
    const pairId = `pair-${i}`;

    return [
      {
        id: `${pairId}-a`,
        pairId,
        symbol,
        isFlipped: false,
        isMatched: false,
      },
      {
        id: `${pairId}-b`,
        pairId,
        symbol,
        isFlipped: false,
        isMatched: false,
      },
    ];
  });
}
