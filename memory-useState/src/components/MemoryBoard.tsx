import type { GameActions, GameState } from "../types/game";
import MemoryCard from "./MemoryCard";
import { isGameFinished } from "../utils/isGameFinished";
import ResultModal from "./ResultModal";
import { formatTime } from "../utils/formatTime";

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
  highscores,
  onExit,
}: GameState &
  GameActions & {
    version: "A" | "B";
    onExit: () => void;
  }) {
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

        <div className="game-controls">
          <button
            type="button"
            className="secondary"
            onClick={onTogglePause}
            disabled={finished}
          >
            {isPaused ? "Återuppta" : "Pausa"}
          </button>

          <button type="button" className="secondary" onClick={onRestart}>
            Återställ
          </button>

          <button type="button" className="secondary" onClick={onExit}>
            Avsluta spel
          </button>
        </div>
      </header>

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
        <ResultModal
          result={{
            attempts,
            elapsedTime,
            difficulty,
          }}
          entries={highscores[difficulty]}
          onRestart={onRestart}
          onExit={onExit}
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
      </div>
    </main>
  );
}
