import type { Difficulty } from "../types/game";
import DifficultySelect from "./DifficultySelect";
import SiteHeader from "./SiteHeader";

type MainMenuProps = {
  difficulty: Difficulty;
  onChangeDifficulty: (difficulty: Difficulty) => void;
  onStart: () => void;
  onHighscore: () => void;
};

export default function MainMenu({
  difficulty,
  onChangeDifficulty,
  onStart,
  onHighscore,
}: MainMenuProps) {
  return (
    <div className="screen">
      <SiteHeader />
      <main className="menu-stage">
        <section className="menu-panel paper-frame">
          <div className="menu-intro">
            <h1>Memory</h1>
            <p className="menu-kicker">En botanisk samling</p>
            <div className="intro-rule" aria-hidden="true" />
            <p className="menu-description">
              Hitta matchande par bland illustrationer inspirerade av naturen.
            </p>
          </div>
          <div className="menu-content">
            <DifficultySelect
              difficulty={difficulty}
              onChangeDifficulty={onChangeDifficulty}
              showSummary
            />
            <div className="menu-actions">
              <button type="button" className="primary start-button" onClick={onStart}>
                Starta spel
              </button>
              <button type="button" className="secondary" onClick={onHighscore}>
                Highscore
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
