import type { Card } from "../types/game";
export default function MemoryCard({
  card,
  onFlip,
  isPaused,
}: {
  card: Card;
  onFlip: (id: string) => void;
  isPaused: boolean;
}) {
  const visible = card.isFlipped || card.isMatched;
  return (
    <button
      type="button"
      className={`memory-card ${visible ? "visible" : ""} ${card.isMatched ? "matched" : ""}`}
      onClick={() => onFlip(card.id)}
      disabled={isPaused || card.isMatched || card.isFlipped}
      aria-label={visible ? `Kort ${card.symbol}` : "Dolt kort"}
    >
      {visible ? card.symbol : "?"}
    </button>
  );
}
