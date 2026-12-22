import { useState } from "react";
import styles from "../../styles/Demos.module.css";

const PYTHON = `def average(xs):
    return sum(xs) / len(xs)`;

const java = (line) => `static double average(int[] xs) {
    int sum = 0;
    for (int x : xs) sum += x;
    ${line}
}`;

const STEPS = [
  {
    button: "Plan it",
    agent: "Source",
    note: "A Python function to translate.",
  },
  {
    button: "Translate it",
    agent: "Planner",
    note: "Reads the structure: one function, one list argument, and a division that must keep its decimals.",
  },
  {
    button: "Run the test",
    agent: "Translator",
    note: "Writes a first Java version. It compiles and looks right.",
    code: java("return sum / xs.length;"),
  },
  {
    button: "Send it back for repair",
    agent: "Reviewer",
    note: "average([1, 2]) should be 1.5 but returned 1.0. Java divided two whole numbers.",
    code: java("return sum / xs.length;"),
    test: "fail",
  },
  {
    button: "Start again",
    agent: "Reviewer",
    note: "average([1, 2]) returned 1.5. This version passes and goes back to the user.",
    code: java("return (double) sum / xs.length;"),
    test: "pass",
  },
];

export default function TranslationDemo() {
  const [step, setStep] = useState(0);
  const now = STEPS[step];

  return (
    <div className={styles.stack}>
      <div className={styles.versus}>
        <section className={styles.panel} aria-label="Python source">
          <div className={styles.panelBar}><span>Python</span></div>
          <pre className={styles.code}>{PYTHON}</pre>
        </section>
        <section className={styles.panel} aria-label="Java translation">
          <div className={styles.panelBar}>
            <span>Java</span>
            {now.test && (
              <span className={now.test === "pass" ? styles.tagDone : styles.tagOpen}>
                {now.test === "pass" ? "Test passed" : "Test failed"}
              </span>
            )}
          </div>
          <pre className={styles.code}>{now.code ?? "Not written yet"}</pre>
        </section>
      </div>

      <p className={styles.message} role="status">
        <strong>{now.agent}.</strong> {now.note}
      </p>
      <div className={styles.buttonRowFlush}>
        <button
          type="button"
          className={styles.primary}
          onClick={() => setStep((s) => (s + 1) % STEPS.length)}
        >
          {now.button}
        </button>
      </div>
    </div>
  );
}
