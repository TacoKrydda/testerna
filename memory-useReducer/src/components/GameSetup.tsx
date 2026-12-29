import { useState } from "react";
import DifficultySelect from "./DifficultySelect";
import { DEFAULT_DIFFICULTY } from "../constants/game";
import type { Difficulty } from "../types/game";

type GameSetupProps = {
  onStart: (difficulty: Difficulty) => void;
  onBack: () => void;
};

export default function GameSetup({ onStart, onBack }: GameSetupProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);

  return (
    <main className="game main-menu">
      <h1>Starta spel</h1>
      <p>Välj vilken svårighetsgrad du vill spela.</p>

      <DifficultySelect
        difficulty={difficulty}
        onChangeDifficulty={setDifficulty}
      />

      <div className="menu-actions">
        <button onClick={() => onStart(difficulty)}>Starta spel</button>

        <button onClick={onBack}>Tillbaka</button>
      </div>
    </main>
  );
}
