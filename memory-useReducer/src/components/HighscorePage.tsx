import { useState } from "react";
import type { Difficulty } from "../types/game";
import { DEFAULT_DIFFICULTY } from "../constants/game";
import { getHighscores } from "../utils/highscoreStorage";
import DifficultySelect from "./DifficultySelect";
import HighscoreList from "./HighscoreList";

type HighscorePageProps = {
  onBack: () => void;
};

export default function HighscorePage({ onBack }: HighscorePageProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);

  const [highscores] = useState(getHighscores);

  return (
    <main className="game">
      <header className="header">
        <h1>Highscore</h1>

        <button className="secondary" onClick={onBack}>
          Tillbaka
        </button>
      </header>

      <DifficultySelect
        difficulty={difficulty}
        onChangeDifficulty={setDifficulty}
      />

      <HighscoreList entries={highscores[difficulty]} />
    </main>
  );
}
