import { useCallback, useEffect, useState } from "react";
import { createCards } from "../data/cards";
import type { Difficulty, GameActions, GameState } from "../types/game";
import { DEFAULT_DIFFICULTY, PAIR_CHECK_DELAY } from "../constants/game";
import { isGameFinished } from "../utils/isGameFinished";
import type { Highscores } from "../types/highscore";
import { getHighscores, saveHighscore } from "../utils/highscoreStorage";

export function useMemoryState(
  initialDifficulty: Difficulty = DEFAULT_DIFFICULTY,
): GameState & GameActions {
  const [cards, setCards] = useState(() => createCards(initialDifficulty));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [roundId, setRoundId] = useState(0);
  const [highscores, setHighscores] = useState<Highscores>(getHighscores);
  const [gameId, setGameId] = useState(() => crypto.randomUUID());
  const isFinished = isGameFinished(cards);

  useEffect(() => {
    if (!isFinished) return;

    const updatedHighscores = saveHighscore({
      id: gameId,
      attempts,
      elapsedTime,
      difficulty,
      createdAt: new Date().toISOString(),
    });

    setHighscores(updatedHighscores);
  }, [isFinished, gameId, attempts, elapsedTime, difficulty]);

  useEffect(() => {
    if (isPaused || isFinished) return;

    const interval = setInterval(() => {
      setElapsedTime((current) => current + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused, isFinished, roundId]);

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

  useEffect(() => {
    if (isPaused || selectedIds.length !== 2) return;

    const timeout = setTimeout(() => {
      onCheckPair();
    }, PAIR_CHECK_DELAY);

    return () => clearTimeout(timeout);
  }, [selectedIds, isPaused, onCheckPair]);

  const resetGame = useCallback((level: Difficulty) => {
    setCards(createCards(level));
    setSelectedIds([]);
    setAttempts(0);
    setIsPaused(false);
    setElapsedTime(0);
    setRoundId((current) => current + 1);
    setGameId(crypto.randomUUID());
  }, []);

  const onRestart = useCallback(() => {
    resetGame(difficulty);
  }, [difficulty, resetGame]);

  const onChangeDifficulty = useCallback(
    (level: Difficulty) => {
      setDifficulty(level);
      resetGame(level);
    },
    [resetGame],
  );

  const onTogglePause = useCallback(() => {
    if (isFinished) return;

    setIsPaused((current) => !current);
  }, [isFinished]);

  return {
    cards,
    selectedIds,
    attempts,
    isPaused,
    elapsedTime,
    difficulty,
    highscores,
    onFlip,
    onRestart,
    onTogglePause,
    onChangeDifficulty,
  };
}
