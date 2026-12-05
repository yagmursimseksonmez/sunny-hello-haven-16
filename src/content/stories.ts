/**
 * All Langsam content, structured accent → story → sentence.
 * German text + English translations + titles live in stories-base.ts;
 * the per-accent spellings (step 1 / step 2 / tips) live in ./accents/<accent>.ts.
 */
import { content as es } from "@/content/accents/es";
import { content as fr } from "@/content/accents/fr";
import { content as hi } from "@/content/accents/hi";
import { content as pl } from "@/content/accents/pl";
import { content as ru } from "@/content/accents/ru";
import { content as tr } from "@/content/accents/tr";
import { content as us } from "@/content/accents/us";
import { STORIES } from "@/content/stories-base";
import type { BaseStory } from "@/content/stories-base";
import type { AccentContent, AccentId, StoryId } from "@/content/types";

export { STORIES };
export type { BaseStory };

export interface AccentMeta {
  id: AccentId;
  label: string;
  flag: string;
}

export const ACCENTS: Array<AccentMeta> = [
  { id: "hi", label: "Hindi", flag: "🇮🇳" },
  { id: "tr", label: "Turkish", flag: "🇹🇷" },
  { id: "pl", label: "Polish", flag: "🇵🇱" },
  { id: "us", label: "American", flag: "🇺🇸" },
  { id: "es", label: "Spanish", flag: "🇪🇸" },
  { id: "fr", label: "French", flag: "🇫🇷" },
  { id: "ru", label: "Russian", flag: "🇷🇺" },
];

export const CONTENT: Record<AccentId, AccentContent> = { hi, tr, pl, us, es, fr, ru };

export function isAccentId(value: string | null): value is AccentId {
  return ACCENTS.some((a) => a.id === value);
}

export function findStory(id: string): BaseStory | undefined {
  return STORIES.find((s) => s.id === id);
}

export function storyForAccent(accent: AccentId): BaseStory | undefined {
  return STORIES.find((s) => s.culture === accent);
}

export function nextStory(id: StoryId): BaseStory | undefined {
  const i = STORIES.findIndex((s) => s.id === id);
  return STORIES[(i + 1) % STORIES.length];
}
