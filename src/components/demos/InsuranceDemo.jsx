import { useState } from "react";
import styles from "../../styles/Demos.module.css";

// Held-out test results from the workbench (demo_data/fremtpl2/*_model_metrics.json).
const FREQUENCY = 0.10179381971128043;
const SEVERITY = 2323.0863561959354;
const COST = FREQUENCY * SEVERITY;
const TAX = 0.1;
const REINSURANCE = 0.03;

const SLIDERS = [
  { id: "expense", label: "Expenses", max: 0.5 },
  { id: "commission", label: "Commission", max: 0.5 },
  { id: "risk", label: "Risk margin", max: 0.5 },
  { id: "profit", label: "Profit margin", max: 0.3 },
];

const euro = (n) => `€${n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function InsuranceDemo() {
  const [load, setLoad] = useState({ expense: 0.15, commission: 0.1, risk: 0.05, profit: 0.05 });

  const subtotal = COST * (1 + load.expense + load.commission + load.risk + REINSURANCE);
  const beforeTax = subtotal / (1 - load.profit);
  const premium = beforeTax * (1 + TAX);

  const parts = [
    { label: "Expected claims", value: COST },
    { label: "Running costs", value: subtotal - COST },
    { label: "Profit", value: beforeTax - subtotal },
    { label: "Tax", value: premium - beforeTax },
  ];

  return (
    <div className={styles.stack}>
      <p className={styles.lead}>
        The model expects {(FREQUENCY * 100).toFixed(1)} claims a year for every 100 policies, at an
        average of {euro(SEVERITY)} each. That makes {euro(COST)} per policy before any loadings.
      </p>

      <div className={styles.versus}>
        <section className={styles.panel} aria-label="Loadings">
          <div className={styles.panelBar}><span>Set the loadings</span></div>
          <div className={styles.pad}>
            {SLIDERS.map((s) => (
              <label key={s.id} className={styles.slider}>
                <span>{s.label}</span>
                <output>{Math.round(load[s.id] * 100)}%</output>
                <input
                  type="range"
                  min="0"
                  max={s.max}
                  step="0.01"
                  value={load[s.id]}
                  onChange={(e) => setLoad((prev) => ({ ...prev, [s.id]: Number(e.target.value) }))}
                />
              </label>
            ))}
          </div>
        </section>

        <section className={styles.panel} aria-label="Indicated premium">
          <div className={styles.panelBar}><span>Indicated premium</span></div>
          <div className={styles.pad}>
            <div className={styles.bigCount}>{euro(premium)}</div>
            {parts.map((p) => (
              <div key={p.label} className={styles.barRow}>
                <span>{p.label}</span>
                <span className={styles.barTrack}>
                  <span className={styles.bar} style={{ width: `${(p.value / premium) * 100}%` }} />
                </span>
                <span className={styles.barValue}>{euro(p.value)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
