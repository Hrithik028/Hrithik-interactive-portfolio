import { useState } from "react";
import styles from "../../styles/Demos.module.css";

// SKILL_KEYWORDS from src/process_jobs.py in AWS-Job-Market-Analytics.
const SKILLS = {
  Python: /\bpython\b/i,
  SQL: /\bsql\b/i,
  AWS: /\baws\b|\bamazon web services\b/i,
  Azure: /\bazure\b/i,
  GCP: /\bgcp\b|\bgoogle cloud\b/i,
  Excel: /\bexcel\b/i,
  "Power BI": /\bpower\s*bi\b/i,
  Tableau: /\btableau\b/i,
  Java: /\bjava\b/i,
  JavaScript: /\bjavascript\b|\bjs\b/i,
  TypeScript: /\btypescript\b/i,
  Docker: /\bdocker\b/i,
  Kubernetes: /\bkubernetes\b|\bk8s\b/i,
  Linux: /\blinux\b/i,
  Git: /\bgit\b|\bgithub\b|\bgitlab\b/i,
  Terraform: /\bterraform\b/i,
  Spark: /\bspark\b|\bpyspark\b/i,
  Airflow: /\bairflow\b/i,
};

// reports/dashboard_screenshots/athena_top_skills.png
const COUNTS = [
  ["AWS", 95],
  ["Azure", 30],
  ["Python", 9],
  ["SQL", 7],
  ["Kubernetes", 6],
  ["Power BI", 3],
  ["Excel", 1],
];

const SAMPLE =
  "We need a data engineer in Sydney who writes Python and SQL, runs pipelines on Amazon Web Services, and ships with Docker and GitHub.";

export default function JobSkillsDemo() {
  const [ad, setAd] = useState(SAMPLE);
  const found = Object.keys(SKILLS).filter((name) => SKILLS[name].test(ad));

  return (
    <div className={styles.versus}>
      <section className={styles.panel} aria-label="Job ad">
        <div className={styles.panelBar}>
          <span>Job ad</span>
          <span className={styles.quiet}>Paste your own</span>
        </div>
        <textarea
          className={styles.adInput}
          value={ad}
          onChange={(e) => setAd(e.target.value)}
          aria-label="Job ad text"
        />
        <div className={styles.found} aria-live="polite">
          <strong>
            {found.length ? `${found.length} ${found.length === 1 ? "skill" : "skills"} found` : "No tracked skills in this ad"}
          </strong>
          <ul className={styles.chips}>
            {found.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </div>
      </section>

      <section className={styles.panel} aria-label="Skill counts">
        <div className={styles.panelBar}><span>Ads mentioning each skill</span></div>
        <div className={styles.pad}>
          {COUNTS.map(([name, n]) => (
            <div key={name} className={styles.barRow}>
              <span>{name}</span>
              <span className={styles.barTrack}>
                <span
                  className={found.includes(name) ? styles.bar : styles.barDim}
                  style={{ width: `${(n / COUNTS[0][1]) * 100}%` }}
                />
              </span>
              <span className={styles.barValue}>{n}</span>
            </div>
          ))}
          <p className={styles.quiet}>Darker bars are skills in your ad.</p>
        </div>
      </section>
    </div>
  );
}
