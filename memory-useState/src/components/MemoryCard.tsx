import type { CSSProperties } from "react";
import type { Card } from "../types/game";
import { SPECIMENS } from "../constants/presentation";
import { toRoman } from "../utils/toRoman";

type Props = {
  card: Card;
  position: number;
  onFlip: (id: string) => void;
  isPaused: boolean;
};

export default function MemoryCard({ card, position, onFlip, isPaused }: Props) {
  const visible = card.isFlipped || card.isMatched;
  const index = Number(card.pairId.split("-")[1]);
  const name = SPECIMENS[index] ?? card.symbol;
  const artPosition: CSSProperties = {
    backgroundPosition: `${(index % 4) * 100 / 3}% ${Math.floor(index / 4) * 50}%`,
  };

  return (
    <button
      type="button"
      className={`memory-card ${visible ? "visible" : ""} ${card.isMatched ? "matched" : ""}`}
      onClick={() => onFlip(card.id)}
      disabled={isPaused || card.isMatched || card.isFlipped}
      aria-label={visible
        ? `Kort ${position}: ${name}${card.isMatched ? ", matchat" : ""}`
        : `Kort ${position}, dolt`}
    >
      {visible ? (
        <span className="card-face">
          <span className="specimen-art" style={artPosition} aria-hidden="true" />
          <span className="specimen-name">{name}</span>
          {card.isMatched && <span className="matched-mark" aria-hidden="true">✓</span>}
        </span>
      ) : (
        <span className="card-number" aria-hidden="true">{toRoman(position)}</span>
      )}
    </button>
  );
}
