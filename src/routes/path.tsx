import { Link, createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { BookOpen, Check, Lock, MessageCircle } from "lucide-react";
import type { ReactElement } from "react";

import { AppShell } from "@/components/AppShell";
import { Mascot } from "@/components/Mascot";
import { STORIES, storyForAccent } from "@/content/stories";
import type { AccentId } from "@/content/types";
import { PHRASES } from "@/lib/phrases";
import { useProgress, useStreak } from "@/lib/prefs";
import type { Progress } from "@/lib/prefs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/path")({
  head: () => ({
    meta: [
      { title: "Your learning path — LANGSAM" },
      { name: "description", content: "Your LANGSAM journey: warm-up phrases, your own story, life in Germany, then other cultures." },
      { property: "og:title", content: "Your learning path — LANGSAM" },
      { property: "og:description", content: "Unlock one story at a time, at your speed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AppShell title="Your path">{(accent) => <LearningPath accent={accent} />}</AppShell>,
});

interface Level {
  key: string;
  emoji: string;
  title: string;
  sub: string;
  done: boolean;
  storyId: string | null;
}

function buildLevels(accent: AccentId, progress: Progress): Array<Level> {
  const warmDone = PHRASES.filter((p) => (progress[`phrase:${p.id}`] ?? []).includes(2)).length;
  const levels: Array<Level> = [{ key: "warm", emoji: "💬", title: "Warm-up", sub: `${warmDone}/6 phrases to Real German`, done: warmDone >= 3, storyId: null }];
  const mine = storyForAccent(accent);
  const ordered = [
    ...(mine === undefined ? [] : [mine]),
    ...STORIES.filter((s) => s.culture === "de"),
    ...STORIES.filter((s) => s.culture !== "de" && s.id !== mine?.id),
  ];
  for (const s of ordered) {
    levels.push({ key: s.id, emoji: s.emoji, title: s.titleDe, sub: s.titles[accent], done: (progress[`story:${s.id}`] ?? []).includes(2), storyId: s.id });
  }
  return levels;
}

function LearningPath({ accent }: { accent: AccentId }): ReactElement {
  const [progress] = useProgress();
  const streak = useStreak();
  const levels = buildLevels(accent, progress);
  const currentIdx = levels.findIndex((l) => !l.done);
  const doneCount = levels.filter((l) => l.done).length;

  return (
    <div>
      <div className="themed-card mb-10 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius)] bg-card p-5 text-card-foreground">
        <Mascot
          mood={streak.today ? "cheer" : "sleepy"}
          say={streak.today ? `${String(streak.count)}-day streak! Wunderbar!` : streak.count > 0 ? `Keep your ${String(streak.count)}-day streak alive today!` : "Practice today to start a streak!"}
        />
        <div className="text-right">
          <p className="display-fx text-4xl font-black">{doneCount}/{levels.length}</p>
          <p className="text-xs font-bold uppercase opacity-60">levels done</p>
        </div>
      </div>

      <ol className="relative mx-auto flex max-w-sm flex-col items-center gap-6 pb-10">
        {levels.map((l, i) => {
          const locked = currentIdx !== -1 && i > currentIdx;
          const current = i === currentIdx;
          const offset = [0, 60, 90, 60, 0, -60, -90, -60][i % 8] ?? 0;
          const node = (
            <span
              className={cn(
                "flex h-20 w-20 items-center justify-center rounded-full border-4 transition",
                l.done && "border-primary bg-primary shadow-[0_6px_0_color-mix(in_oklab,var(--primary)_55%,black)]",
                current && "animate-pulse border-tomato bg-card shadow-[0_6px_0_var(--tomato)]",
                locked && "border-current/20 bg-muted grayscale opacity-50",
                !l.done && !current && !locked && "border-current bg-card",
              )}
            >
              {locked ? <Lock className="h-8 w-8" /> : l.done ? <Check className="h-9 w-9 text-primary-foreground" strokeWidth={3} /> : l.storyId === null ? <MessageCircle className="h-8 w-8" /> : <BookOpen className="h-8 w-8" />}
            </span>
          );
          return (
            <li key={l.key} className="flex flex-col items-center text-center" style={{ transform: `translateX(${offset}px)` }}>
              {current && <span className="mb-1 rounded-full bg-tomato px-3 py-0.5 text-xs font-black uppercase text-primary-foreground">Start here</span>}
              {locked ? (
                <button type="button" aria-label={`${l.title} is locked`} onClick={() => { toast("Locked for now", { description: `Finish "${levels[currentIdx]?.title ?? "the current level"}" first to unlock this.` }); }}>{node}</button>
              ) : l.storyId === null ? (
                <Link to="/phrases">{node}</Link>
              ) : (
                <Link to="/stories/$storyId" params={{ storyId: l.storyId }}>{node}</Link>
              )}
              <span className="mt-2 max-w-[11rem] text-balance text-sm font-black">{l.title}</span>
              <span className="max-w-[11rem] text-balance text-xs opacity-60">{l.sub}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
