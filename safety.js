// Phrase matching only. This does not predict suicide or determine clinical risk.
const urgent = /\b(?:i(?:'m| am) going to kill myself|kill myself|end my life|suicide plan|(?:taken|took) too many(?: pills| tablets)?|possible overdose|(?:i|they|someone) (?:may have )?overdosed|(?:can't|cannot) breathe|(?:going to|will) hurt (?:myself|someone)|threatened to kill)\b/i;
export function safetySignal(input) {
  const text = String(input ?? "").normalize("NFKC").replace(/[\u200b-\u200f\ufeff]/g, "").trim().slice(0, 2000);
  return { urgent: urgent.test(text), text };
}
