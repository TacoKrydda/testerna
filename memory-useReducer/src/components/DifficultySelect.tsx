import type { Difficulty } from "../types/game";

type Props = {
  difficulty: Difficulty;
  onChangeDifficulty: (difficulty: Difficulty) => void;
};

export default function DifficultySelect({
  difficulty,
  onChangeDifficulty,
}: Props) {
  return (
    <div className="difficulty">
      <label htmlFor="difficulty">Svårighetsgrad</label>

      <select
        id="difficulty"
        value={difficulty}
        onChange={(e) => onChangeDifficulty(e.target.value as Difficulty)}
      >
        <option value="easy">Lätt</option>
        <option value="medium">Medel</option>
        <option value="hard">Svår</option>
      </select>
    </div>
  );
}
