import { useState } from "react";
import styles from "../../styles/Demos.module.css";

const MODELS = ["Ollama", "OpenAI", "Anthropic", "Gemini"];

const OPENING = [
  { from: "you", text: "Find data analyst jobs in Sydney and start an application for the best one." },
  { from: "bot", text: "I searched the job board in my browser and picked one that fits your resume notes." },
  { from: "bot", text: "The site wants a sign-in. May I use the login saved in your vault? I can use it, but I can't see it.", ask: true },
];

export default function SilasDemo() {
  const [model, setModel] = useState(MODELS[0]);
  const [answer, setAnswer] = useState(null);

  const messages = [...OPENING];
  if (answer === "yes") {
    messages.push(
      { from: "you", text: "Allow once" },
      { from: "bot", text: "Signed in. The form is open and filled from your notes. I've left Submit for you." }
    );
  }
  if (answer === "no") {
    messages.push(
      { from: "you", text: "Not now" },
      { from: "bot", text: "No problem. I saved the job to your tracker and stopped there." }
    );
  }

  return (
    <div className={styles.stack}>
      <section className={styles.panel} aria-label="Chat with a bot">
        <div className={styles.panelBar}>
          <span>Job scout</span>
          <label className={styles.inlineLabel}>
            Runs on
            <select value={model} onChange={(e) => setModel(e.target.value)}>
              {MODELS.map((m) => <option key={m}>{m}</option>)}
            </select>
          </label>
        </div>
        <div className={styles.chat} aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={m.from === "you" ? styles.bubbleYou : styles.bubbleBot}>
              {m.text}
              {m.ask && !answer && (
                <div className={styles.askRow}>
                  <button type="button" className={styles.primary} onClick={() => setAnswer("yes")}>
                    Allow once
                  </button>
                  <button type="button" className={styles.button} onClick={() => setAnswer("no")}>
                    Not now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        {answer && (
          <div className={styles.buttonRow}>
            <button type="button" className={styles.button} onClick={() => setAnswer(null)}>
              Start again
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
