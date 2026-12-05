export type AccentId = "hi" | "tr" | "pl" | "us" | "es" | "fr" | "ru";

export interface Tip {
  /** Tip in the learner's base language (native script). */
  native: string;
  /** Same tip in English. */
  english: string;
}

export interface SentenceSpelling {
  /** Step 1: how the learner's accent hears the German sentence, in their own alphabet/spelling. */
  heard: string;
  /** Step 2: correct German pronunciation in the learner's alphabet. Wrap sounds that differ from step 1 in [square brackets]. */
  bridge: string;
  /** Tip about the 1–2 hardest words of this sentence. */
  tip: Tip;
}

export type StoryId =
  | "diwali"
  | "tee"
  | "pierogi"
  | "thanksgiving"
  | "trauben"
  | "baguette"
  | "neujahr"
  | "sonntag"
  | "pfand"
  | "puenktlich";

export type PhraseId = "morning" | "name" | "thanks" | "how" | "coffee" | "sorry";

export interface AccentContent {
  /** Exactly 5 entries per story, in sentence order. */
  stories: Record<StoryId, Array<SentenceSpelling>>;
  phrases: Record<PhraseId, SentenceSpelling>;
}
