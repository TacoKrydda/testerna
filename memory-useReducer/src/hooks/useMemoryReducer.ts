import { useCallback, useReducer } from "react";
import { createCards } from "../data/cards";
import type { GameActions, GameState } from "../types/game";

type Action =
  | { type: "FLIP_CARD"; id: string }
  | { type: "CHECK_PAIR" }
  | { type: "RESET" }
  | { type: "TOGGLE_PAUSE" };

function initialState(): GameState {
  return {
    cards: createCards(),
    selectedIds: [],
    attempts: 0,
    isPaused: false,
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
    default:
      return state;
  }
}

export function useMemoryReducer(): GameState & GameActions {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const onFlip = useCallback(
    (id: string) => dispatch({ type: "FLIP_CARD", id }),
    [],
  );
  const onCheckPair = useCallback(() => dispatch({ type: "CHECK_PAIR" }), []);
  const onRestart = useCallback(() => dispatch({ type: "RESET" }), []);

  const onTogglePause = useCallback(() => {
    dispatch({ type: "TOGGLE_PAUSE" });
  }, []);
  return { ...state, onFlip, onCheckPair, onRestart, onTogglePause };
}
