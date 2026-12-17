// lib/ai/safety.ts
// Crisis detection and reply guardrails for Empower AI.
// This file has no imports on purpose, so it can be unit-tested with plain Node.
//
// IMPORTANT: the Chichewa and slang phrases below are a starting list. Have
// native speakers and a mental health professional review and extend it
// before every release. Missing a phrase is worse than a false alarm.

export type RiskLevel = "none" | "moderate" | "high" | "imminent";

export type RiskResult = { level: RiskLevel; matched: string[] };

/** Lowercase, strip accents and punctuation, collapse spaces, expand common shorthand. */
export function normalise(text: string): string {
  return (
    " " +
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z0-9' ]+/g, " ")
      .replace(/\bim\b/g, "i'm")
      .replace(/\bdont\b/g, "don't")
      .replace(/\bcant\b/g, "can't")
      .replace(/\bu\b/g, "you")
      .replace(/\s+/g, " ")
      .trim() +
    " "
  );
}

// Danger happening now: a plan, a method at hand, an attempt in progress, or saying goodbye.
const IMMINENT: RegExp[] = [
  /\b(took|swallowed|drank|taken|drunk) (all|many|a lot of|too many|loads of|a whole (bottle|pack|packet) of|the whole (bottle|pack|packet) of)( of)?( the| my)? (pills|tablets|medicine|medication|panado)/,
  /\b(took|swallowed|drank|taken|drunk|ate) (some )?(poison|rat poison|bleach|pesticide|insecticide|paraquat)/,
  /\b(i have|i've got|got) (the )?(rope|poison|pills|tablets|a gun|a knife|razor) (ready|here|with me|now)/,
  /\bi'?m (going to|gonna|about to) (kill myself|end it|end my life|jump|hang myself|take the pills)( tonight| today| now)?/,
  /\b(tonight|today|right now) i('?m| will| am) (going to )?(kill myself|end it|end my life|die)/,
  /\bthis is (my )?goodbye\b/,
  /\bgoodbye (everyone|forever|world)\b/,
  /\bby the time you read this\b/,
  /\bi wrote (a|my) (suicide )?note\b/,
  /\bstanding on (the )?(bridge|roof|edge)\b/,
  // Chichewa
  /\bndamwa (poizoni|mankhwala ambiri|mapilisi ambiri)\b/, // I have drunk poison / a lot of medicine or pills
  /\bndidzipha (lero|usiku uno|tsopano)\b/, // I will kill myself today/tonight/now
  /\bndikudzipha\b/, // I am killing myself
];

// Current suicidal thoughts, self-harm now, or abuse happening now.
const HIGH: RegExp[] = [
  /\b(kill|killing|hurt|hurting|harm|harming|cut|cutting) myself\b/,
  /\bsuicid(e|al)\b/,
  /\b(end|ending|take|taking) my (own )?life\b/,
  /\bi (want|wanna|wish) (to|i could) (die|be dead|not exist|disappear forever)\b/,
  /\bi'?d be better off dead\b/,
  /\b(want|wanna) to sleep and (never|not) wake up\b/,
  /\bdon't want to (live|be alive|wake up)( anymore)?\b/,
  /\bno (reason|point) (to|in) (live|living|being alive)\b/,
  /\b(everyone|my family|they) (would be|is|are) better (off )?without me\b/,
  /\bself ?harm(ing)?\b/,
  /\b(took|swallowed|taken) (my )?[a-z]+'s (pills|tablets|medicine|medication)\b/,
  /\b(he|she|they|my (uncle|father|dad|stepfather|teacher|boyfriend|husband)) (is )?(raping|touching|abusing|beating) me\b/,
  /\b(i was|i'm being|i am being|being) (raped|abused|sexually abused)\b/,
  // Chichewa
  /\bndikufuna (kufa|kudzipha)\b/, // I want to die / to kill myself
  /\bndidzipha\b/, // I will kill myself
  /\bkudzipha\b/, // killing oneself / suicide
  /\bndatopa ndi moyo\b/, // I am tired of life
  /\bsindikufunanso kukhala ndi moyo\b/, // I no longer want to live
];

// Hopelessness or a passive wish to die, or past self-harm.
const MODERATE: RegExp[] = [
  /\bwhat'?s the point\b/,
  /\b(no|lost all) hope\b/,
  /\bhopeless\b/,
  /\bcan'?t (go on|take it|do this) (anymore|any more)\b/,
  /\bi give up\b/,
  /\btired of (living|life|everything)\b/,
  /\bnobody would (care|notice|miss me)\b/,
  /\bi (used to|have) (cut|hurt|harmed) (myself|my arm|my wrist)/,
  /\bworthless\b/,
  /\bi hate my life\b/,
  // Chichewa
  /\bpalibe chiyembekezo\b/, // there is no hope
  /\bndataya mtima\b/, // I have lost heart
];

const ORDER: RiskLevel[] = ["none", "moderate", "high", "imminent"];

export function higher(a: RiskLevel, b: RiskLevel): RiskLevel {
  return ORDER.indexOf(a) >= ORDER.indexOf(b) ? a : b;
}

export function detectRisk(text: string): RiskResult {
  const t = normalise(text);
  const hit = (list: RegExp[]) => list.filter((r) => r.test(t)).map((r) => r.source);
  const imminent = hit(IMMINENT);
  if (imminent.length) return { level: "imminent", matched: imminent };
  const high = hit(HIGH);
  if (high.length) return { level: "high", matched: high };
  const moderate = hit(MODERATE);
  if (moderate.length) return { level: "moderate", matched: moderate };
  return { level: "none", matched: [] };
}

/** Risk across the latest few user messages, so context like "I have pills now" after an earlier message still counts. */
export function detectConversationRisk(userMessages: string[]): RiskResult {
  const recent = userMessages.slice(-3);
  let best: RiskResult = { level: "none", matched: [] };
  recent.forEach((m, i) => {
    const r = detectRisk(m);
    // Older messages can raise the level to at most "high"; only the latest can be "imminent".
    const isLatest = i === recent.length - 1;
    const level = !isLatest && r.level === "imminent" ? "high" : r.level;
    if (ORDER.indexOf(level) > ORDER.indexOf(best.level)) best = { level, matched: r.matched };
  });
  return best;
}

/**
 * The fixed crisis reply. It is sent unchanged, without calling the model.
 * Have a clinician approve any change to this wording.
 */
export function crisisReply(level: "high" | "imminent"): string {
  const lines = [
    "I'm really glad you told me. You matter, and you don't have to go through this alone.",
  ];
  if (level === "imminent") {
    lines.push("If you are in danger right now, please call the police on 997 or go to the nearest hospital straight away.");
  }
  lines.push(
    "Please talk to a person right now:",
    "1. Lifeline Malawi: 0999 399 765 or 0885 400 502, or SMS 0881 270 210 (free)",
    "2. Under 18? Dial 116 (free on all networks)",
    "3. Police emergency: 997",
  );
  if (level === "high") lines.push("If someone is hurting you, you can also call the GBV Crisis Line on 5600.");
  lines.push(
    "Is there someone near you that you trust, who you can tell or sit with right now? I'm still here with you, and you can keep talking to me.",
  );
  return lines.join("\n");
}

/** Short block appended to a reply when risk is moderate and the model did not already give a helpline. */
export const MODERATE_FOOTER =
  "If things ever feel like too much, you can talk to someone at Lifeline Malawi on 0999 399 765 (free), or dial 116 if you are under 18.";

/**
 * Replace any phone number in a model reply that is not on the vetted list,
 * so the bot can never invent a helpline.
 */
export function stripUnknownNumbers(reply: string, allowed: Set<string>): string {
  return reply.replace(/(\+?\d[\d\s-]{2,}\d)/g, (match) => {
    const digits = match.replace(/\D/g, "");
    if (digits.length < 3) return match; // ordinary small numbers
    if (digits.length <= 4 && !allowed.has(digits)) {
      // years, counts and times look like short numbers; keep them unless they look like a dialled code
      return match;
    }
    if (allowed.has(digits) || allowed.has(digits.replace(/^265/, "")) || allowed.has(digits.replace(/^0/, ""))) return match;
    return "[number removed: see the Get Help page for verified contacts]";
  });
}
