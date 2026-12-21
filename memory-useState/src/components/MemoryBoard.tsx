import type { GameActions, GameState } from "../types/game";
import MemoryCard from "./MemoryCard";
export default function MemoryBoard({
  cards,
  selectedIds,
  attempts,
  elapsedTime,
  onFlip,
  onCheckPair,
  onRestart,
  isPaused,
  onTogglePause,
  version,
}: GameState & GameActions & { version: "A" | "B" }) {
  const pairs = cards.filter((c) => c.isMatched).length / 2;
  const finished = pairs === cards.length / 2;
  return (
    <main className="game">
      <header className="header">
        <div>
          <p className="eyebrow">KÄRNPROTOTYP · IMPLEMENTATION {version}</p>
          <h1>Memory</h1>
          <p className="subtitle">
            {version === "A" ? "useState" : "useReducer"} – utan timer och
            automatiska effekter
          </p>
        </div>
        <button className="secondary" onClick={onRestart}>
          Återställ
        </button>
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
        <p className="success" role="status">
          Alla par hittade!
        </p>
      )}
      <section className="board" aria-label="Memorykort">
        {cards.map((card) => (
          <MemoryCard
            key={card.id}
            card={card}
            onFlip={onFlip}
            isPaused={isPaused}
          />
        ))}
      </section>
      <div className="actions">
        <button
          className="primary"
          onClick={onCheckPair}
          disabled={isPaused || selectedIds.length !== 2}
        >
          Kontrollera par
        </button>
        <p>
          Vänd två kort och tryck sedan på ”Kontrollera par”. Vid fel vänds
          korten tillbaka direkt.
        </p>
        <button type="button" className="secondary" onClick={onTogglePause}>
          {isPaused ? "Återuppta" : "Pausa spelet"}
        </button>
      </div>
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
