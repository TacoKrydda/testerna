import { useState } from "react";
import type { Difficulty } from "../types/game";
import { getHighscores } from "../utils/highscoreStorage";
import DifficultySelect from "./DifficultySelect";
import HighscoreList from "./HighscoreList";
import SiteHeader from "./SiteHeader";

type HighscorePageProps = {
  initialDifficulty: Difficulty;
  onBack: () => void;
};

export default function HighscorePage({ initialDifficulty, onBack }: HighscorePageProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [highscores] = useState(getHighscores);

  return (
    <div className="screen highscore-screen">
      <SiteHeader>
        <button type="button" className="secondary" onClick={onBack}>
          Tillbaka till menyn
        </button>
      </SiteHeader>
      <main className="highscore-stage">
        <section className="highscore-panel paper-frame">
          <div className="highscore-heading">
            <h1>Highscore</h1>
            <DifficultySelect
              difficulty={difficulty}
              onChangeDifficulty={setDifficulty}
            />
          </div>
          <HighscoreList entries={highscores[difficulty]} />
          <p className="highscore-note">Dina fem bästa resultat per svårighetsgrad sparas i webbläsaren.</p>
        </section>
      </main>
    </div>
  );
}
