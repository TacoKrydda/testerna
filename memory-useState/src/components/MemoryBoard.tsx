import type { GameActions, GameState } from "../types/game";
import MemoryCard from "./MemoryCard";
import DifficultySelect from "./DifficultySelect";
import { isGameFinished } from "../utils/isGameFinished";
import GameResult from "./GameResult";
import HighscoreList from "./HighscoreList";

export default function MemoryBoard({
  cards,
  selectedIds,
  attempts,
  elapsedTime,
  onFlip,
  onRestart,
  isPaused,
  onTogglePause,
  version,
  difficulty,
  onChangeDifficulty,
  highscores,
}: GameState & GameActions & { version: "A" | "B" }) {
  const pairs = cards.filter((c) => c.isMatched).length / 2;
  const finished = isGameFinished(cards);

  return (
    <main className="game">
      <header className="header">
        <div>
          <p className="eyebrow">MEMORY · IMPLEMENTATION {version}</p>

          <h1>Memory</h1>

          <p className="subtitle">
            {version === "A" ? "useState" : "useReducer"}
          </p>
        </div>

        <button className="secondary" onClick={onRestart}>
          Återställ
        </button>
      </header>

      <DifficultySelect
        difficulty={difficulty}
        onChangeDifficulty={onChangeDifficulty}
      />

      <section className="stats">
        <div>
          <span>Försök</span>
          <strong>{attempts}</strong>
        </div>

        <div>
          <span>Hittade par</span>
          <strong>
            {pairs} / {cards.length / 2}
          </strong>
        </div>

        <div>
          <span>Valda kort</span>
          <strong>{selectedIds.length} / 2</strong>
        </div>

        <div className="stat">
          <span>Tid</span>
          <strong>{formatTime(elapsedTime)}</strong>
        </div>
      </section>

      {finished && (
        <GameResult
          result={{
            attempts,
            elapsedTime,
            difficulty,
          }}
          onRestart={onRestart}
        />
      )}

      <section className="board" aria-label="Memorykort">
        {cards.map((card) => (
          <MemoryCard
            key={card.id}
            card={card}
            onFlip={onFlip}
            isPaused={isPaused || selectedIds.length === 2}
          />
        ))}
      </section>

      <div className="actions">
        <p>Vänd två kort för att automatiskt kontrollera paret.</p>

        <button
          type="button"
          className="secondary"
          onClick={onTogglePause}
          disabled={finished}
        >
          {isPaused ? "Återuppta" : "Pausa spelet"}
        </button>
      </div>

      <HighscoreList entries={highscores[difficulty]} />
    </main>
  );
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;
}
