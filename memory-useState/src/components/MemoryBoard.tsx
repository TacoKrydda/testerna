import type { GameActions, GameState } from "../types/game";
import MemoryCard from "./MemoryCard";
import SiteHeader from "./SiteHeader";
import ResultModal from "./ResultModal";
import { DIFFICULTY_LABELS } from "../constants/presentation";
import { isGameFinished } from "../utils/isGameFinished";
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
    <div className="screen game-screen">
      <SiteHeader detail={`Svårighetsgrad: ${DIFFICULTY_LABELS[difficulty]}`}>
        <nav className="game-controls" aria-label="Spelkontroller">
          <button type="button" className="secondary" onClick={onTogglePause} disabled={finished}>
            {isPaused ? "Återuppta" : "Pausa"}
          </button>
          <button type="button" className="secondary" onClick={onRestart}>
            Återställ
          </button>
          <button type="button" className="secondary" onClick={onExit}>
            Avsluta spel
          </button>
        </nav>
      </SiteHeader>

      <main className="game">
        <h1 className="sr-only">Memory</h1>

        <section className="stats" aria-label="Spelstatus">
          <div className="stats-inner">
            <div className="stat">
              <span>Försök</span>
              <strong>{String(attempts).padStart(2, "0")}</strong>
            </div>
            <div className="stat">
              <span>Hittade par</span>
              <strong>{String(pairs).padStart(2, "0")} <i>/</i> {String(cards.length / 2).padStart(2, "0")}</strong>
            </div>
            <div className="stat">
              <span>Valda kort</span>
              <strong>{selectedIds.length} <i>/</i> 2</strong>
            </div>
            <div className="stat">
              <span>Tid</span>
              <strong>{formatTime(elapsedTime)}</strong>
            </div>
          </div>
        </section>

        <div className="board-stage">
          {isPaused && <p className="pause-notice" role="status">Spelet är pausat</p>}
          <section className={`board board--${difficulty}`} aria-label="Memorykort">
            {cards.map((card, index) => (
              <MemoryCard
                key={card.id}
                card={card}
                position={index + 1}
                onFlip={onFlip}
                isPaused={isPaused || selectedIds.length === 2}
              />
            ))}
          </section>
        </div>

        <footer className="game-footer">
          <p>Vänd två kort för att kontrollera om de bildar ett par.</p>
          <span className="implementation">{version === "A" ? "useState" : "useReducer"}</span>
        </footer>

        {finished && (
          <ResultModal
            result={{ attempts, elapsedTime, difficulty }}
            entries={highscores[difficulty]}
            onRestart={onRestart}
            onExit={onExit}
          />
        )}
      </main>
    </div>
  );
}
