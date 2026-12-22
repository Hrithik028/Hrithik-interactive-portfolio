// Two small schedulers and a case generator, used by the BuildStencil demo.
const DAYS = ["mon", "tue", "wed", "thu", "fri"];
const HOURS = ["09", "11", "13", "15", "17"];

function random(seed) {
  let s = seed * 2654435761;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(items, next) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// Every seventh case is the trap: same day, different times, written with a space.
export function makeCases(seed) {
  const next = random(seed);
  const slots = DAYS.flatMap((d) => HOURS.map((h) => `${d}-${h}:00`));

  return Array.from({ length: 42 }, (_, i) => {
    if (i % 7 === 6) {
      const [a, b] = shuffled(["9am", "11am", "1pm", "3pm"], next);
      return { replies: [`Mon ${a}`, `Mon ${b}`], expected: [] };
    }

    const people = 2 + (i % 3);
    const pool = shuffled(slots, next);
    const shared = i % 2 ? pool.splice(0, 1) : [];
    const replies = Array.from({ length: people }, () =>
      shuffled([...shared, ...pool.splice(0, 2)], next).join(" ")
    );
    return { replies, expected: shared };
  });
}

function parse(reply, repaired) {
  const tokens = reply.toLowerCase().split(/[\s,]+/).filter(Boolean);
  // The repair: a day and time split by a space is ambiguous, so join them.
  if (repaired && tokens.some((t) => /^\d{1,2}(am|pm)$/.test(t))) return [tokens.join("-")];
  return tokens;
}

function compareReplies(people) {
  const [first, ...rest] = people.map((p) => new Set(p));
  return [...first].filter((slot) => rest.every((set) => set.has(slot)));
}

function countGrid(people) {
  const votes = new Map();
  for (const person of people) {
    for (const slot of new Set(person)) votes.set(slot, (votes.get(slot) ?? 0) + 1);
  }
  return [...votes].filter(([, n]) => n === people.length).map(([slot]) => slot);
}

export function runVersion(id, { replies, expected }, repaired) {
  const people = replies.map((r) => parse(r, repaired));
  const answer = id === "A" ? compareReplies(people) : countGrid(people);
  return {
    ok: answer.length === expected.length && answer.every((slot) => expected.includes(slot)),
    input: replies.join('" and "'),
  };
}
