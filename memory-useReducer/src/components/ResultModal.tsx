import { useEffect, useRef } from "react";
import type { GameResult as Result } from "../types/result";
import type { HighscoreEntry } from "../types/highscore";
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
      className="result-modal"
      aria-label="Spelresultat"
      onCancel={(event) => {
        event.preventDefault();
        onExit();
      }}
    >
      <GameResult result={result} onRestart={onRestart} />

      <HighscoreList entries={entries} />

      <button type="button" className="secondary" onClick={onExit}>
        Till huvudmenyn
      </button>
    </dialog>
  );
}
