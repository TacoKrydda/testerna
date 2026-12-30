import type { GameResult as Result } from "../types/result";
import { DIFFICULTY_LABELS } from "../constants/presentation";
import { formatTime } from "../utils/formatTime";

export default function GameResult({ result }: { result: Result }) {
  return (
    <section className="game-result">
      <h2 id="result-title">Spelet är klart!</h2>
      <p className="result-subtitle">Du hittade alla par.</p>
      <div className="result-stats">
        <div>
          <span>Försök</span>
          <strong>{String(result.attempts).padStart(2, "0")}</strong>
        </div>
        <div>
          <span>Tid</span>
          <strong>{formatTime(result.elapsedTime)}</strong>
        </div>
      </div>
      <p className="result-difficulty">Svårighetsgrad: {DIFFICULTY_LABELS[result.difficulty]}</p>
    </section>
  );
}
