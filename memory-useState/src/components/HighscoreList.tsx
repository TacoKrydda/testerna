import type { HighscoreEntry } from "../types/highscore";
import { formatTime } from "../utils/formatTime";

type HighscoreListProps = {
  entries: HighscoreEntry[];
  title?: string;
  compact?: boolean;
};

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("sv-SE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function HighscoreList({
  entries,
  title,
  compact = false,
}: HighscoreListProps) {
  return (
    <section className={`highscore ${compact ? "highscore--compact" : ""}`}>
      {title && <h3>{title}</h3>}
      {entries.length === 0 ? (
        <div className="empty-highscore">
          <p>Inga sparade resultat ännu.</p>
          <small>Spela en omgång för att lägga till ett resultat.</small>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="highscore-table">
            <thead>
              <tr>
                <th scope="col">Placering</th>
                <th scope="col">Försök</th>
                <th scope="col">Tid</th>
                {!compact && <th scope="col">Datum</th>}
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={entry.id}>
                  <td>{String(index + 1).padStart(2, "0")}{index === 0 && <span className="rank-star" aria-label="Bästa resultat"> ★</span>}</td>
                  <td>{String(entry.attempts).padStart(2, "0")}</td>
                  <td>{formatTime(entry.elapsedTime)}</td>
                  {!compact && <td><time dateTime={entry.createdAt}>{formatDate(entry.createdAt)}</time></td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
