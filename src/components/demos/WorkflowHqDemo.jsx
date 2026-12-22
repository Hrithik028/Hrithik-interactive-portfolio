import { useState } from "react";
import styles from "../../styles/Demos.module.css";

const LANES = ["Backlog", "In progress", "Released"];

const START = [
  { key: "WHQ-40", title: "Add password reset", lane: 0, version: 1 },
  { key: "WHQ-41", title: "Write release notes", lane: 0, version: 1 },
  { key: "WHQ-42", title: "Verify webhook signatures", lane: 1, version: 1 },
];

const makePlan = (cards) =>
  cards
    .filter((c) => c.lane < 2 && c.key !== "WHQ-41")
    .map((c) => ({ key: c.key, to: c.lane + 1, version: c.version, approved: true }));

export default function WorkflowHqDemo() {
  const [cards, setCards] = useState(START);
  const [plan, setPlan] = useState(() => makePlan(START));
  const [message, setMessage] = useState("");

  const move = (key, lane) => {
    setMessage("");
    setCards((prev) =>
      prev.map((c) => (c.key === key ? { ...c, lane, version: c.version + 1 } : c))
    );
  };

  const apply = () => {
    const approved = plan.filter((p) => p.approved);
    const stale = approved.find(
      (p) => cards.find((c) => c.key === p.key).version !== p.version
    );
    // All or nothing: one changed ticket rejects the whole plan.
    if (stale) {
      setMessage(`${stale.key} changed after this plan was written, so nothing was applied.`);
      return;
    }
    setCards((prev) =>
      prev.map((c) => {
        const step = approved.find((p) => p.key === c.key);
        return step ? { ...c, lane: step.to, version: c.version + 1 } : c;
      })
    );
    setPlan([]);
    setMessage(`Applied ${approved.length} approved ${approved.length === 1 ? "change" : "changes"}.`);
  };

  const refresh = () => {
    const next = makePlan(cards);
    setPlan(next);
    setMessage(next.length ? "" : "Every ticket is released. Move one back to get a new plan.");
  };

  return (
    <div className={styles.stack}>
      <div className={styles.board}>
        {LANES.map((lane, i) => (
          <section key={lane} className={styles.lane} aria-label={lane}>
            <h3 className={styles.laneTitle}>{lane}</h3>
            {cards.filter((c) => c.lane === i).map((c) => (
              <div key={c.key} className={styles.card}>
                <span className={styles.quiet}>{c.key}</span>
                <strong>{c.title}</strong>
                <label className={styles.moveTo}>
                  Move to
                  <select value={c.lane} onChange={(e) => move(c.key, Number(e.target.value))}>
                    {LANES.map((l, n) => (
                      <option key={l} value={n}>{l}</option>
                    ))}
                  </select>
                </label>
              </div>
            ))}
          </section>
        ))}
      </div>

      <section className={styles.panel} aria-label="AI proposal">
        <div className={styles.panelBar}>
          <span>AI proposes</span>
          <span className={styles.quiet}>Nothing changes until you approve</span>
        </div>
        <div className={styles.pad}>
          {plan.map((p) => (
            <label key={p.key} className={styles.check}>
              <input
                type="checkbox"
                checked={p.approved}
                onChange={() =>
                  setPlan((prev) =>
                    prev.map((x) => (x.key === p.key ? { ...x, approved: !x.approved } : x))
                  )
                }
              />
              Move {p.key} to {LANES[p.to]}
            </label>
          ))}
          <p className={styles.message} role="status">
            {message || "Try moving one of these tickets yourself first, then approve the plan."}
          </p>
          <div className={styles.buttonRowFlush}>
            <button
              type="button"
              className={styles.primary}
              onClick={apply}
              disabled={!plan.some((p) => p.approved)}
            >
              Approve and apply
            </button>
            <button type="button" className={styles.button} onClick={refresh}>
              Ask for a new plan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
