import { HIGHSCORE_STORAGE_KEY, MAX_HIGHSCORES } from "../constants/highscore";

import type { HighscoreEntry, Highscores } from "../types/highscore";

function createEmptyHighscores(): Highscores {
  return {
    easy: [],
    medium: [],
    hard: [],
  };
}

export function getHighscores(): Highscores {
  try {
    const stored = localStorage.getItem(HIGHSCORE_STORAGE_KEY);

    return stored ? JSON.parse(stored) : createEmptyHighscores();
  } catch {
    return createEmptyHighscores();
  }
}

function sortHighscores(entries: HighscoreEntry[]): HighscoreEntry[] {
  return [...entries].sort(
    (a, b) => a.attempts - b.attempts || a.elapsedTime - b.elapsedTime,
  );
}

export function saveHighscore(entry: HighscoreEntry): Highscores {
  const highscores = getHighscores();
  const entries = highscores[entry.difficulty];

  if (entries.some((item) => item.id === entry.id)) {
    return highscores;
  }

  highscores[entry.difficulty] = sortHighscores([...entries, entry]).slice(
    0,
    MAX_HIGHSCORES,
  );

  localStorage.setItem(HIGHSCORE_STORAGE_KEY, JSON.stringify(highscores));

  return highscores;
}
