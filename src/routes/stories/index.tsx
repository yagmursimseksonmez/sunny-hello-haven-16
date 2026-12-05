import { Link, createFileRoute } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { AppShell } from "@/components/AppShell";
import { Mascot } from "@/components/Mascot";
import { STORIES, storyForAccent } from "@/content/stories";
import type { BaseStory } from "@/content/stories";
import type { AccentId } from "@/content/types";
import { useProgress } from "@/lib/prefs";
import type { Progress } from "@/lib/prefs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/stories/")({
  head: () => ({
    meta: [
      { title: "Story library — LANGSAM" },
      { name: "description", content: "Short German culture stories: yours, theirs, and everyone else's — read in your accent, then in real German." },
      { property: "og:title", content: "Story library — LANGSAM" },
      { property: "og:description", content: "Your story, their stories, other cultures — all in German." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AppShell title="Stories">{(accent) => <Library accent={accent} />}</AppShell>,
});

function Dots({ progress, id }: { progress: Progress; id: string }): ReactElement {
  const done = progress[`story:${id}`] ?? [];
  return (
    <span className="flex gap-1.5" aria-label={`${done.length} of 3 steps done`}>
      {[0, 1, 2].map((s) => (
        <span key={s} className={cn("h-2.5 w-2.5 rounded-full border border-current", done.includes(s) && "bg-current")} />
      ))}
    </span>
  );
}

export function StoryCard({ story, accent, progress, big = false }: { story: BaseStory; accent: AccentId; progress: Progress; big?: boolean }): ReactElement {
  return (
    <Link
      to="/stories/$storyId"
      params={{ storyId: story.id }}
      className={cn("themed-card group flex overflow-hidden rounded-[var(--radius)] bg-card text-card-foreground transition hover:-translate-y-1", big ? "flex-col md:flex-row" : "flex-col")}
    >
      <div className={cn("flex items-center justify-center", big ? "h-44 md:h-auto md:w-2/5" : "h-28")} style={{ background: story.tint }}>
        <span className={cn("transition group-hover:scale-110", big ? "text-8xl" : "text-6xl")}>{story.emoji}</span>
      </div>
      <div className={cn("flex flex-1 flex-col gap-1", big ? "p-6 md:p-8" : "p-4")}>
        <h3 className={cn("display-fx hyphens-auto break-words font-black leading-tight", big ? "text-3xl md:text-4xl" : "text-base md:text-lg")}>{story.titleDe}</h3>
        <p className="text-sm opacity-70">{story.titles[accent]}</p>
        <div className="mt-auto flex items-center justify-between pt-3 text-xs font-bold opacity-80">
          <span>5 sentences · 2 min</span>
          <Dots progress={progress} id={story.id} />
        </div>
      </div>
    </Link>
  );
}

function Library({ accent }: { accent: AccentId }): ReactElement {
  const [progress] = useProgress();
  const mine = storyForAccent(accent);
  const german = STORIES.filter((s) => s.culture === "de");
  const others = STORIES.filter((s) => s.culture !== "de" && s.id !== mine?.id);
  return (
    <div className="space-y-10">
      <Mascot mood="happy" say="Start with your own story — it's easiest to hear!" />
      {mine !== undefined && (
        <section>
          <h2 className="mb-3 text-sm font-black uppercase tracking-widest opacity-70">Your story</h2>
          <StoryCard story={mine} accent={accent} progress={progress} big />
        </section>
      )}
      <section>
        <h2 className="mb-3 text-sm font-black uppercase tracking-widest opacity-70">Their stories: life in Germany</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {german.map((s) => <StoryCard key={s.id} story={s} accent={accent} progress={progress} />)}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-sm font-black uppercase tracking-widest opacity-70">Other cultures</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {others.map((s) => <StoryCard key={s.id} story={s} accent={accent} progress={progress} />)}
        </div>
      </section>
    </div>
  );
}
