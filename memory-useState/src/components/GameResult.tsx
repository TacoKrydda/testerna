import type { GameResult as Result } from "../types/result";
import { formatTime } from "../utils/formatTime";

type Props = {
  result: Result;
  onRestart: () => void;
};

export default function GameResult({ result, onRestart }: Props) {
  return (
    <section className="game-result">
      <h2>Spelet är klart!</h2>
      <p>Du hittade alla par.</p>

      <div className="result-stats">
        <div>
          <span>Försök</span>
          <strong>{result.attempts}</strong>
        </div>

        <div>
          <span>Tid</span>
          <strong>{formatTime(result.elapsedTime)}</strong>
        </div>
      </div>

      <p>Svårighetsgrad: {result.difficulty}</p>

      <button onClick={onRestart}>Spela igen</button>
    </section>
  );
}
