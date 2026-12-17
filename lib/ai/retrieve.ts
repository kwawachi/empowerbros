// lib/ai/retrieve.ts
// Lightweight retrieval over the vetted knowledge library. No external service:
// scores passages by keyword and word overlap with the recent conversation.
import { PASSAGES, type Passage } from "./knowledge";

const STOP = new Set(
  "a an the and or but if to of in on at for with is are was were be been am i me my you your it this that so do does did not no just really very can could would should have has had what how why when who about from".split(" "),
);

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9' ]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
}

export function retrieve(query: string, k = 3): Passage[] {
  const q = ` ${query.toLowerCase()} `;
  const qWords = new Set(words(query));
  const scored = PASSAGES.map((p) => {
    let score = 0;
    for (const kw of p.keywords) {
      if (kw.includes(" ") ? q.includes(kw) : qWords.has(kw)) score += kw.includes(" ") ? 4 : 3;
    }
    for (const w of words(p.topic + " " + p.text)) if (qWords.has(w)) score += 0.25;
    return { p, score };
  })
    .filter((s) => s.score >= 3)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, k).map((s) => s.p);
}

export function formatContext(passages: Passage[]): string {
  if (!passages.length) return "";
  return passages.map((p, i) => `[${i + 1}] ${p.topic}: ${p.text} (Source: ${p.source})`).join("\n");
}
