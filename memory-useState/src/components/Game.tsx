import MemoryBoard from "./MemoryBoard";
import { useMemoryState } from "../hooks/useMemoryState";
import type { Difficulty } from "../types/game";

type GameProps = {
  difficulty: Difficulty;
  onExit: () => void;
};

export default function Game({ difficulty, onExit }: GameProps) {
  const game = useMemoryState(difficulty);

  return <MemoryBoard {...game} version="A" onExit={onExit} />;
}
