import { useCallback, useEffect, useReducer, useRef } from "react";
import { createCards } from "../data/cards";
import type { Difficulty, GameActions, GameState } from "../types/game";
import { DEFAULT_DIFFICULTY, PAIR_CHECK_DELAY } from "../constants/game";
import { isGameFinished } from "../utils/isGameFinished";
import type { Highscores } from "../types/highscore";
import { getHighscores, saveHighscore } from "../utils/highscoreStorage";

type ReducerState = GameState & {
  roundId: number;
};

type Action =
  | { type: "FLIP_CARD"; id: string }
  | { type: "CHECK_PAIR" }
  | { type: "RESET" }
  | { type: "TOGGLE_PAUSE" }
  | { type: "TICK" }
  | { type: "CHANGE_DIFFICULTY"; difficulty: Difficulty }
  | { type: "SET_HIGHSCORES"; highscores: Highscores };

function initialState(
  difficulty: Difficulty = DEFAULT_DIFFICULTY,
  roundId = 0,
  highscores: Highscores = {
    easy: [],
    medium: [],
    hard: [],
  },
): ReducerState {
  return {
    cards: createCards(difficulty),
    selectedIds: [],
    attempts: 0,
    isPaused: false,
    elapsedTime: 0,
    difficulty,
    roundId,
    highscores,
  };
}

function reducer(state: ReducerState, action: Action): ReducerState {
  switch (action.type) {
    case "FLIP_CARD": {
      if (state.isPaused) return state;
      if (state.selectedIds.length >= 2) return state;
      const card = state.cards.find((c) => c.id === action.id);
      if (!card || card.isFlipped || card.isMatched) return state;
      return {
        ...state,
        cards: state.cards.map((c) =>
          c.id === action.id ? { ...c, isFlipped: true } : c,
        ),
        selectedIds: [...state.selectedIds, action.id],
      };
    }
    case "CHECK_PAIR": {
      if (state.isPaused) return state;
      if (state.selectedIds.length !== 2) return state;
      const [a, b] = state.selectedIds;
      const first = state.cards.find((c) => c.id === a);
      const second = state.cards.find((c) => c.id === b);
      if (!first || !second) return state;
      const match = first.pairId === second.pairId;
      return {
        ...state,
        cards: state.cards.map((c) =>
          state.selectedIds.includes(c.id)
            ? { ...c, isMatched: match, isFlipped: match }
            : c,
        ),
        selectedIds: [],
        attempts: state.attempts + 1,
      };
    }

    case "RESET":
      return initialState(
        state.difficulty,
        state.roundId + 1,
        state.highscores,
      );

    case "CHANGE_DIFFICULTY":
      return initialState(
        action.difficulty,
        state.roundId + 1,
        state.highscores,
      );

    case "TOGGLE_PAUSE":
      if (isGameFinished(state.cards)) return state;

      return {
        ...state,
        isPaused: !state.isPaused,
      };

    case "TICK":
      if (state.isPaused || isGameFinished(state.cards)) {
        return state;
      }

      return {
        ...state,
        elapsedTime: state.elapsedTime + 1,
      };

    case "SET_HIGHSCORES":
      return {
        ...state,
        highscores: action.highscores,
      };

    default:
      return state;
  }
}

export function useMemoryReducer(
  initialDifficulty: Difficulty = DEFAULT_DIFFICULTY,
): GameState & GameActions {
  const [state, dispatch] = useReducer(
    reducer,
    initialDifficulty,
    (difficulty) => initialState(difficulty, 0, getHighscores()),
  );
  const isFinished = isGameFinished(state.cards);
  const savedRoundRef = useRef<number | null>(null);

  useEffect(() => {
    if (state.isPaused || isFinished) return;

    const interval = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.isPaused, isFinished, state.roundId]);

  useEffect(() => {
    if (state.isPaused || state.selectedIds.length !== 2) return;

    const timeout = setTimeout(() => {
      dispatch({ type: "CHECK_PAIR" });
    }, PAIR_CHECK_DELAY);

    return () => clearTimeout(timeout);
  }, [state.selectedIds, state.isPaused]);

  useEffect(() => {
    if (!isFinished) return;
    if (savedRoundRef.current === state.roundId) return;

    const highscores = saveHighscore({
      id: crypto.randomUUID(),
      attempts: state.attempts,
      elapsedTime: state.elapsedTime,
      difficulty: state.difficulty,
      createdAt: new Date().toISOString(),
    });

    savedRoundRef.current = state.roundId;

    dispatch({
      type: "SET_HIGHSCORES",
      highscores,
    });
  }, [
    isFinished,
    state.roundId,
    state.attempts,
    state.elapsedTime,
    state.difficulty,
  ]);

  const onChangeDifficulty = useCallback((difficulty: Difficulty) => {
    dispatch({
      type: "CHANGE_DIFFICULTY",
      difficulty,
    });
  }, []);

  const onFlip = useCallback(
    (id: string) => dispatch({ type: "FLIP_CARD", id }),
    [],
  );
  const onRestart = useCallback(() => dispatch({ type: "RESET" }), []);

  const onTogglePause = useCallback(() => {
    dispatch({ type: "TOGGLE_PAUSE" });
  }, []);

  return {
    cards: state.cards,
    selectedIds: state.selectedIds,
    attempts: state.attempts,
    isPaused: state.isPaused,
    elapsedTime: state.elapsedTime,
    difficulty: state.difficulty,
    highscores: state.highscores,
    onFlip,
    onRestart,
    onTogglePause,
    onChangeDifficulty,
  };
}
