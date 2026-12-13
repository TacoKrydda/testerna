import type { Card } from "../types/game";
const symbols = ["🍎", "🚀", "🐱", "🌈", "⚽", "🍕"];
// Fast ordning i båda projekten för reproducerbara tester.
export function createCards(): Card[] {
  return symbols.flatMap((symbol, i) => {
    const pairId = `pair-${i}`;
    return [
      { id: `${pairId}-a`, pairId, symbol, isFlipped: false, isMatched: false },
      { id: `${pairId}-b`, pairId, symbol, isFlipped: false, isMatched: false },
    ];
  });
}
