import { useEffect, useRef, useState } from "react";
import { scan } from "../../lib/codesentinel/scan";
import { buildIssuePayload, diffReports } from "../../lib/codesentinel/ingest";
import styles from "../../styles/Demos.module.css";

const FILE = "server.js";

const VULNERABLE = `// Look up users by name
export function searchUsers(db, name) {
  return db.query(
    \`SELECT * FROM users WHERE name = '\${name}'\`
  );
}
`;

const FIXED = `// Look up users by name
export function searchUsers(db, name) {
  return db.query(
    "SELECT * FROM users WHERE name = $1", [name]
  );
}
`;

const SECRET = `const apiKey = "demo_sk_never_use_this_key";\n`;

const EXIT_TEXT = {
  0: "Build passes",
  1: "Build blocked: high severity",
  2: "Build blocked: critical severity",
};

// Same decision CodeSentinel makes after every scan: open what is new, close what is gone.
function applyReport(tickets, report) {
  const open = tickets.filter((t) => t.open).map((t) => t.fingerprint);
  const { toCreate, toResolve } = diffReports(open, report);
  if (!toCreate.length && !toResolve.length) return tickets;

  const next = tickets.map((t) =>
    t.open && toResolve.includes(t.fingerprint) ? { ...t, open: false } : t
  );
  for (const finding of toCreate) {
    next.push({
      key: `SEC-${next.length + 1}`,
      fingerprint: finding.fingerprint,
      title: buildIssuePayload(finding).summary,
      line: finding.line,
      fix: finding.remediation,
      open: true,
    });
  }
  return next;
}

export default function CodeSentinelDemo() {
  const [code, setCode] = useState(VULNERABLE);
  const [report, setReport] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [scanning, setScanning] = useState(true);
  const backdropRef = useRef(null);

  useEffect(() => {
    setScanning(true);
    const timer = window.setTimeout(() => {
      const result = scan(code, FILE);
      setReport(result);
      setTickets((prev) => applyReport(prev, result));
      setScanning(false);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [code]);

  const flagged = new Set(scanning ? [] : report?.findings.map((f) => f.line));
  const isFixed = !code.includes("${name}");
  const hasSecret = code.includes(SECRET);

  return (
    <div className={styles.sentinel}>
      <section className={styles.panel} aria-label="Code editor">
        <div className={styles.panelBar}>
          <span>{FILE}</span>
          <span className={styles.quiet}>Edit this code</span>
        </div>

        <div className={`${styles.editor} ${scanning ? styles.editorScanning : ""}`}>
          <pre ref={backdropRef} className={styles.editorBack} aria-hidden="true">
            {code.split("\n").map((text, i) => (
              <span key={i} className={flagged.has(i + 1) ? styles.lineBad : styles.line}>
                {text || " "}
              </span>
            ))}
          </pre>
          <textarea
            className={styles.editorInput}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onScroll={(e) => {
              if (!backdropRef.current) return;
              backdropRef.current.scrollTop = e.currentTarget.scrollTop;
              backdropRef.current.scrollLeft = e.currentTarget.scrollLeft;
            }}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            wrap="off"
            aria-label={`${FILE}, editable`}
          />
        </div>

        <div className={styles.buttonRow}>
          <button
            type="button"
            className={styles.primary}
            onClick={() =>
              setCode((hasSecret ? SECRET : "") + (isFixed ? VULNERABLE : FIXED))
            }
          >
            {isFixed ? "Bring the bug back" : "Fix the bug"}
          </button>
          <button
            type="button"
            className={styles.button}
            onClick={() => setCode(hasSecret ? code.replace(SECRET, "") : code + SECRET)}
          >
            {hasSecret ? "Remove the leaked key" : "Leak an API key"}
          </button>
        </div>
      </section>

      <section className={styles.panel} aria-label="Scan result and Jira issues">
        <div className={styles.panelBar}>
          <span>Jira issues</span>
        </div>

        <div className={styles.verdict} aria-live="polite">
          {scanning || !report ? (
            <span>Scanning…</span>
          ) : (
            <>
              <strong className={report.exitCode ? styles.bad : styles.good}>
                {EXIT_TEXT[report.exitCode]}
              </strong>
              <span>Score {report.summary.score}/100</span>
            </>
          )}
        </div>

        <ol className={styles.tickets}>
          {[...tickets].reverse().map((t) => (
            <li key={t.key} className={t.open ? styles.ticket : styles.ticketDone}>
              <div className={styles.ticketTop}>
                <strong>{t.key}</strong>
                <span className={t.open ? styles.tagOpen : styles.tagDone}>
                  {t.open ? "Open" : "Done"}
                </span>
              </div>
              <div className={styles.ticketTitle}>
                {t.title}, line {t.line}
              </div>
              <div className={styles.quiet}>
                {t.open ? t.fix : "No longer found in the latest scan, so it was closed."}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
