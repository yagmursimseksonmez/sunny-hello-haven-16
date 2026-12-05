import type { PhraseId } from "@/content/types";

export interface Phrase {
  id: PhraseId;
  german: string;
  meaning: string;
}

export const STEP_NAMES = ["Your sounds", "The bridge", "Real German"] as const;

export const PHRASES: Array<Phrase> = [
  { id: "morning", german: "Guten Morgen", meaning: "Good morning" },
  { id: "name", german: "Ich heiße Anna", meaning: "My name is Anna" },
  { id: "thanks", german: "Vielen Dank", meaning: "Thank you very much" },
  { id: "how", german: "Wie geht's?", meaning: "How are you?" },
  { id: "coffee", german: "Ich hätte gern einen Kaffee", meaning: "I'd like a coffee" },
  { id: "sorry", german: "Entschuldigung", meaning: "Excuse me" },
];

export interface Segment {
  text: string;
  marked: boolean;
}

export function parseBridge(bridge: string): Array<Segment> {
  const out: Array<Segment> = [];
  const re = /\[([^\]]+)\]|([^[]+)/gu;
  for (const m of bridge.matchAll(re)) {
    const markedText = m[1];
    const plainText = m[2];
    if (markedText !== undefined) {
      out.push({ text: markedText, marked: true });
    } else if (plainText !== undefined) {
      out.push({ text: plainText, marked: false });
    }
  }
  return out;
}
