import { STORIES } from "@/content/stories-base";
import { PHRASES } from "@/lib/phrases";

export function allGermanTexts(): Array<string> {
  return [...PHRASES.map((p) => p.german), ...STORIES.flatMap((s) => s.sentences.map((x) => x.de))];
}
