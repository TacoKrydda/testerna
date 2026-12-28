import MemoryBoard from "./MemoryBoard";
import { useMemoryReducer } from "../hooks/useMemoryReducer";
import type { Difficulty } from "../types/game";

type GameProps = {
  difficulty: Difficulty;
  onExit: () => void;
};

export default function Game({ difficulty, onExit }: GameProps) {
  const game = useMemoryReducer(difficulty);

  return <MemoryBoard {...game} version="B" onExit={onExit} />;
}
