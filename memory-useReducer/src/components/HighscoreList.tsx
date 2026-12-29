import type { HighscoreEntry } from "../types/highscore";
import { formatTime } from "../utils/formatTime";

type HighscoreListProps = {
  entries: HighscoreEntry[];
};

export default function HighscoreList({ entries }: HighscoreListProps) {
  return (
    <section className="highscore">
      <h2>Highscore</h2>

      {entries.length === 0 ? (
        <p>Inga sparade resultat ännu.</p>
      ) : (
        <table className="highscore-table">
          <thead>
            <tr>
              <th scope="col">Placering</th>
              <th scope="col">Försök</th>
              <th scope="col">Tid</th>
            </tr>
          </thead>

          <tbody>
            {entries.map((entry, index) => (
              <tr key={entry.id}>
                <td>{index + 1}</td>
                <td>{entry.attempts}</td>
                <td>{formatTime(entry.elapsedTime)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
