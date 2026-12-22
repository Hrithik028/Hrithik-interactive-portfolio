// partial_ratio as used by RapidFuzz: the best match between the shorter text and any
// same-length window of the longer one, scored 0-100 on shared letters in order.
function commonLength(a, b) {
  let row = new Array(b.length + 1).fill(0);
  for (const ch of a) {
    const next = [0];
    for (let j = 1; j <= b.length; j++) {
      next[j] = ch === b[j - 1] ? row[j - 1] + 1 : Math.max(row[j], next[j - 1]);
    }
    row = next;
  }
  return row[b.length];
}

const ratio = (a, b) => (200 * commonLength(a, b)) / (a.length + b.length);

export function partialRatio(first, second) {
  const a = first.toLowerCase();
  const b = second.toLowerCase();
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  if (!short) return 0;

  let best = 0;
  for (let i = 1 - short.length; i < long.length; i++) {
    const window = long.slice(Math.max(0, i), i + short.length);
    best = Math.max(best, ratio(short, window));
  }
  return best;
}
