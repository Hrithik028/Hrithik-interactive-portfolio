import { useState } from "react";
import { makeCases, runVersion } from "../../lib/schedulers";
import styles from "../../styles/Demos.module.css";

const VERSIONS = [
  { id: "A", name: "Version A: compares replies" },
  { id: "B", name: "Version B: counts a grid" },
];

function run(seed, repaired) {
  const cases = makeCases(seed);
  return VERSIONS.map((v) => ({ ...v, results: cases.map((c) => runVersion(v.id, c, repaired)) }));
}

export default function BuildStencilDemo() {
  const [seed, setSeed] = useState(7);
  const [repaired, setRepaired] = useState(false);

  const versions = run(seed, repaired);
  const passed = versions.map((v) => v.results.filter((r) => r.ok).length);
  const firstMiss = versions.flatMap((v) => v.results).find((r) => !r.ok);

  return (
    <div className={styles.stack}>
      <p className={styles.lead}>
        The task: read everyone&apos;s free times and find a slot they all share.
      </p>

      <div className={styles.versus}>
        {versions.map((v, i) => (
          <section key={v.id} className={styles.panel} aria-label={v.name}>
            <div className={styles.panelBar}>
              <span>{v.name}</span>
            </div>
            <div className={styles.pad}>
              <div className={styles.bigCount}>{passed[i]} of 42 correct</div>
              <div className={styles.cells} aria-hidden="true">
                {v.results.map((r, n) => (
                  <span key={n} className={r.ok ? styles.cellOk : styles.cellBad} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <p className={styles.message} role="status">
        {firstMiss
          ? `Both miss the same trap. Given "${firstMiss.input}", they see "Mon" twice and call it a match.`
          : "Both solve every case, so the result is a tie. BuildStencil records that instead of inventing a winner."}
      </p>

      <div className={styles.buttonRowFlush}>
        <button type="button" className={styles.primary} onClick={() => setRepaired((r) => !r)}>
          {repaired ? "Undo the repair" : "Repair both versions"}
        </button>
        <button type="button" className={styles.button} onClick={() => setSeed((s) => s + 1)}>
          Run 42 new cases
        </button>
      </div>
    </div>
  );
}
