import { useState } from "react";
import { partialRatio } from "../../lib/fuzzy";
import styles from "../../styles/Demos.module.css";

const STOPS = [
  "Circular Quay", "Central Station", "Town Hall", "Wynyard", "Martin Place", "Kings Cross",
  "Bondi Junction", "Bondi Beach", "Coogee Beach", "Maroubra Junction", "Randwick", "Kensington",
  "Kingsford", "Surry Hills", "Redfern", "Newtown", "Marrickville", "Leichhardt", "Balmain",
  "Rozelle", "Glebe Point", "Pyrmont", "Barangaroo", "Milsons Point", "North Sydney", "Neutral Bay",
  "Mosman", "Manly Wharf", "Dee Why", "Chatswood", "Macquarie Park", "Epping", "Parramatta",
  "Burwood", "Strathfield", "Ashfield", "Bankstown", "Hurstville", "Kogarah", "Rockdale",
];
const MIN_SCORE = 60;
const TRIES = ["circlar key", "bondai", "paramata", "woolloomooloo"];

export default function TransitDemo() {
  const [query, setQuery] = useState(TRIES[0]);
  const text = query.trim();
  const matches = STOPS.map((name) => ({ name, score: partialRatio(text, name) }))
    .filter((m) => m.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <div className={styles.stack}>
      <section className={styles.panel} aria-label="Stop search">
        <div className={styles.panelBar}><span>Find a stop</span></div>
        <div className={styles.pad}>
          <input
            className={styles.search}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Stop name"
          />
          <div className={styles.buttonRowFlush}>
            {TRIES.map((t) => (
              <button key={t} type="button" className={styles.button} onClick={() => setQuery(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.panel} aria-label="Matches">
        <div className={styles.panelBar}>
          <span>Best matches</span>
          <span className={styles.quiet}>Similarity out of 100</span>
        </div>
        <div className={styles.pad} aria-live="polite">
          {matches.map((m) => (
            <div key={m.name} className={styles.barRow}>
              <span>{m.name}</span>
              <span className={styles.barTrack}>
                <span className={styles.bar} style={{ width: `${m.score}%` }} />
              </span>
              <span className={styles.barValue}>{Math.round(m.score)}</span>
            </div>
          ))}
          {!matches.length && (
            <p className={styles.message}>
              {text
                ? `Nothing scores ${MIN_SCORE} or more for "${text}". Try fewer letters.`
                : "Type part of a stop name."}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
