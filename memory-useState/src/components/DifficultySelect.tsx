import { useId } from "react";
import type { Difficulty } from "../types/game";
import { DIFFICULTY_PAIRS } from "../constants/game";
import { DIFFICULTY_LABELS } from "../constants/presentation";

type Props = {
  difficulty: Difficulty;
  onChangeDifficulty: (difficulty: Difficulty) => void;
  showSummary?: boolean;
};

const levels: Difficulty[] = ["easy", "medium", "hard"];

export default function DifficultySelect({
  difficulty,
  onChangeDifficulty,
  showSummary = false,
}: Props) {
  const name = useId();
  const pairs = DIFFICULTY_PAIRS[difficulty];

  return (
    <fieldset className="difficulty">
      <legend>Svårighetsgrad</legend>
      <div className="difficulty-options">
        {levels.map((level) => (
          <label key={level} className="difficulty-option">
            <input
              type="radio"
              name={name}
              value={level}
              checked={difficulty === level}
              onChange={() => onChangeDifficulty(level)}
            />
            <span>{DIFFICULTY_LABELS[level]}</span>
          </label>
        ))}
      </div>
      {showSummary && (
        <p className="difficulty-summary">
          {pairs * 2} kort <span aria-hidden="true">·</span> {pairs} unika par
        </p>
      )}
    </fieldset>
  );
}
