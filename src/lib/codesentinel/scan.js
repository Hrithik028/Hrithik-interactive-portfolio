// Browser port of scanContent() and the score from CodeSentinel's src/scanner.js.
// rules.js and ingest.js next to this file are unmodified copies from
// https://github.com/Hrithik028/CodeSentinel. The CLI hashes the fingerprint with
// SHA-256; here the same four parts are kept as a plain string.
import { RULES, SEVERITY_WEIGHT } from "./rules.js";

export function scan(content, file) {
  const extension = file.slice(file.lastIndexOf("."));
  const findings = [];

  for (const rule of RULES) {
    if (!rule.extensions.includes(extension)) continue;

    for (const match of content.matchAll(rule.pattern)) {
      const before = content.slice(0, match.index);
      const line = before.split("\n").length;

      findings.push({
        fingerprint: `${rule.id}:${file}:${line}:${match[0]}`,
        ruleId: rule.id,
        title: rule.title,
        severity: rule.severity,
        file,
        line,
        message: rule.message,
        remediation: rule.remediation,
      });
    }
  }

  const deductions = findings.reduce((sum, f) => sum + SEVERITY_WEIGHT[f.severity], 0);
  const has = (severity) => findings.some((f) => f.severity === severity);

  return {
    findings,
    summary: { score: Math.max(0, 100 - deductions) },
    // Same exit codes as the CLI, which is what makes it usable as a CI gate.
    exitCode: has("critical") ? 2 : has("high") ? 1 : 0,
  };
}
