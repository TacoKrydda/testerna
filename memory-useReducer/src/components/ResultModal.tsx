import { useEffect, useRef } from "react";
import type { GameResult as Result } from "../types/result";
import type { HighscoreEntry } from "../types/highscore";
import { DIFFICULTY_LABELS } from "../constants/presentation";
import GameResult from "./GameResult";
import HighscoreList from "./HighscoreList";

type ResultModalProps = {
  result: Result;
  entries: HighscoreEntry[];
  onRestart: () => void;
  onExit: () => void;
};

export default function ResultModal({
  result,
  entries,
  onRestart,
  onExit,
}: ResultModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="result-modal paper-frame"
      aria-labelledby="result-title"
      onCancel={(event) => {
        event.preventDefault();
        onExit();
      }}
    >
      <GameResult result={result} />
      <HighscoreList
        entries={entries}
        title={`Highscore · ${DIFFICULTY_LABELS[result.difficulty]}`}
        compact
      />
      <div className="result-actions">
        <button type="button" className="primary" onClick={onRestart}>Spela igen</button>
        <button type="button" className="secondary" onClick={onExit}>Till huvudmenyn</button>
      </div>
    </dialog>
  );
}
