import { useCallback, useState } from "react";
import { createCards } from "../data/cards";
import type { GameActions, GameState } from "../types/game";

export function useMemoryState(): GameState & GameActions {
  const [cards, setCards] = useState(createCards);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const onFlip = useCallback(
    (id: string) => {
      if (isPaused) return;
      if (selectedIds.length >= 2) return;
      const card = cards.find((c) => c.id === id);
      if (!card || card.isFlipped || card.isMatched) return;
      setCards((current) =>
        current.map((c) => (c.id === id ? { ...c, isFlipped: true } : c)),
      );
      setSelectedIds((current) => [...current, id]);
    },
    [cards, selectedIds, isPaused],
  );

  const onCheckPair = useCallback(() => {
    if (isPaused) return;
    if (selectedIds.length !== 2) return;
    const [a, b] = selectedIds;
    const first = cards.find((c) => c.id === a);
    const second = cards.find((c) => c.id === b);
    if (!first || !second) return;
    setAttempts((current) => current + 1);
    const match = first.pairId === second.pairId;
    setCards((current) =>
      current.map((c) =>
        selectedIds.includes(c.id)
          ? { ...c, isMatched: match, isFlipped: match }
          : c,
      ),
    );
    setSelectedIds([]);
  }, [cards, selectedIds, isPaused]);

  const onRestart = useCallback(() => {
    setCards(createCards());
    setSelectedIds([]);
    setAttempts(0);
    setIsPaused(false);
  }, []);

  const onTogglePause = useCallback(() => {
    setIsPaused((current) => !current);
  }, []);

  return {
    cards,
    selectedIds,
    attempts,
    isPaused,
    onFlip,
    onCheckPair,
    onRestart,
    onTogglePause,
  };
}
