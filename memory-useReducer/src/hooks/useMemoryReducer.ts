import { useCallback, useEffect, useReducer } from "react";
import { createCards } from "../data/cards";
import type { GameActions, GameState } from "../types/game";
import { PAIR_CHECK_DELAY } from "../constants/game";

type Action =
  | { type: "FLIP_CARD"; id: string }
  | { type: "CHECK_PAIR" }
  | { type: "RESET" }
  | { type: "TOGGLE_PAUSE" }
  | { type: "TICK" };

function initialState(): GameState {
  return {
    cards: createCards(),
    selectedIds: [],
    attempts: 0,
    isPaused: false,
    elapsedTime: 0,
  };
}

function reducer(state: GameState, action: Action): GameState {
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
      return initialState();

    case "TOGGLE_PAUSE":
      return {
        ...state,
        isPaused: !state.isPaused,
      };
    case "TICK":
      if (state.isPaused) return state;

      return {
        ...state,
        elapsedTime: state.elapsedTime + 1,
      };
    default:
      return state;
  }
}

export function useMemoryReducer(): GameState & GameActions {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  useEffect(() => {
    if (state.isPaused) return;

    const interval = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.isPaused]);

  useEffect(() => {
    if (state.isPaused || state.selectedIds.length !== 2) return;

    const timeout = setTimeout(() => {
      dispatch({ type: "CHECK_PAIR" });
    }, PAIR_CHECK_DELAY);

    return () => clearTimeout(timeout);
  }, [state.selectedIds, state.isPaused]);

  const onFlip = useCallback(
    (id: string) => dispatch({ type: "FLIP_CARD", id }),
    [],
  );
  const onRestart = useCallback(() => dispatch({ type: "RESET" }), []);

  const onTogglePause = useCallback(() => {
    dispatch({ type: "TOGGLE_PAUSE" });
  }, []);
  return { ...state, onFlip, onRestart, onTogglePause };
}
