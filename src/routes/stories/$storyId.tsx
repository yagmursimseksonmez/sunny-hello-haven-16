import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lightbulb, Pause, Play, Repeat, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";

import { AppShell } from "@/components/AppShell";
import { Confetti } from "@/components/Confetti";
import { Mascot } from "@/components/Mascot";
import { Recorder } from "@/components/Recorder";
import { Typewriter } from "@/components/Typewriter";
import { CONTENT, findStory, nextStory } from "@/content/stories";
import type { BaseStory } from "@/content/stories";
import type { AccentId } from "@/content/types";
import { useAudio } from "@/lib/audio";
import { parseBridge } from "@/lib/phrases";
import type { Segment } from "@/lib/phrases";
import { useProgress } from "@/lib/prefs";
import { cn } from "@/lib/utils";
import { NATIVE_VOICE, REPEAT_SPEED, STEP_SPEEDS, voiceForStep } from "@/lib/voices";

export const Route = createFileRoute("/stories/$storyId")({
  loader: ({ params }) => {
    const story = findStory(params.storyId);
    if (story === undefined) {
      throw notFound();
    }
    return { storyId: story.id, title: story.titleDe, emoji: story.emoji };
  },
  head: ({ loaderData }) => {
    const title = loaderData === undefined ? "Story — LANGSAM" : `${loaderData.emoji} ${loaderData.title} — LANGSAM`;
    return {
      meta: [
        { title },
        { name: "description", content: "A five-sentence German story: hear it in your accent, cross the bridge, then speak real German." },
        { property: "og:title", content: title },
        { property: "og:description", content: "Read and hear this story in your accent, then in real German." },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ReaderRoute,
});

function ReaderRoute(): ReactElement {
  const { storyId } = Route.useLoaderData();
  const story = findStory(storyId);
  return <AppShell>{(accent) => (story === undefined ? null : <Reader key={`${story.id}-${accent}`} story={story} accent={accent} />)}</AppShell>;
}

const STEP_LABELS = ["1 · Your sounds", "2 · The bridge", "3 · Real German"];

function Reader({ story, accent }: { story: BaseStory; accent: AccentId }): ReactElement {
  const [step, setStep] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState<Array<number>>([]);
  const [party, setParty] = useState(false);
  const [, mark] = useProgress();
  const audio = useAudio();
  const token = useRef(0);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const spellings = CONTENT[accent].stories[story.id];
  const next = nextStory(story.id);
  const speed = STEP_SPEEDS[step] ?? 1;
  const voice = voiceForStep(accent, step);

  const markRef = useRef(mark);
  markRef.current = mark;
  const prefetchRef = useRef(audio.prefetch);
  prefetchRef.current = audio.prefetch;

  useEffect(() => {
    markRef.current(`story:${story.id}`, 0);
  }, [story.id]);

  useEffect(() => {
    prefetchRef.current(story.sentences.map((s) => ({ voiceId: voice, speed, text: s.de })));
  }, [voice, speed, story.sentences]);

  function switchStep(s: number): void {
    stopPlayback();
    setStep(s);
    const first = mark(`story:${story.id}`, s);
    if (s === 2 && first) {
      setParty(true);
      window.setTimeout(() => {
        setParty(false);
      }, 2600);
    }
  }

  function stopPlayback(): void {
    token.current += 1;
    audio.stop();
    setPlaying(false);
    setActive(null);
  }

  async function playFrom(start: number): Promise<void> {
    token.current += 1;
    const my = token.current;
    setPlaying(true);
    const playAt = async (i: number): Promise<void> => {
      const sentence = story.sentences[i];
      if (token.current !== my || sentence === undefined) {
        return;
      }
      setActive(i);
      cardRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
      await audio.play(`s-${i}`, { voiceId: voice, speed, text: sentence.de });
      await playAt(i + 1);
    };
    await playAt(start);
    if (token.current === my) {
      setPlaying(false);
      setActive(null);
    }
  }

  function segmentsFor(i: number): Array<Segment> {
    const sp = spellings[i];
    const de = story.sentences[i]?.de ?? "";
    if (sp === undefined || step === 2) {
      return [{ text: de, marked: false }];
    }
    return step === 0 ? [{ text: sp.heard, marked: false }] : parseBridge(sp.bridge);
  }

  return (
    <div className="pb-28">
      {party && <Confetti message="Du hast es geschafft! 🎉" />}
      <div className="sticky top-0 z-20 -mx-5 bg-background/90 px-5 pb-3 pt-3 backdrop-blur" style={{ background: "color-mix(in oklab, var(--background) 88%, transparent)" }}>
        <div className="flex items-center gap-3">
          <Link to="/stories" className="btn btn-ghost h-10 w-10 shrink-0 p-0" aria-label="Back to stories"><ArrowLeft className="h-5 w-5" /></Link>
          <span className="text-2xl">{story.emoji}</span>
          <div className="min-w-0">
            <h1 className="display-fx text-balance text-xl font-black leading-tight md:text-2xl">{story.titleDe}</h1>
            <p className="text-xs opacity-70">{story.titles[accent]}</p>
          </div>
        </div>
        <div className="relative mt-3 grid grid-cols-3 rounded-full border-2 border-current p-1">
          <div className="absolute inset-y-1 rounded-full bg-tomato transition-all duration-500 ease-out" style={{ left: `calc(${step * 33.333}% + 4px)`, width: "calc(33.333% - 8px)" }} />
          {STEP_LABELS.map((l, i) => (
            <button key={l} type="button" onClick={() => { switchStep(i); }} className={cn("relative z-10 rounded-full px-1 py-2 text-xs font-black leading-tight transition md:text-sm", i === step && "text-primary-foreground")}>
              {l}
            </button>
          ))}
          <span className="absolute -bottom-5 text-lg transition-all duration-500 ease-out" style={{ left: `calc(${step * 33.333 + 16.66}% - 12px)` }}>🐌</span>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {story.sentences.map((s, i) => {
          const sp = spellings[i];
          const isActive = active === i;
          return (
            <div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={cn(
                "themed-card relative overflow-hidden rounded-[var(--radius)] bg-card p-5 text-card-foreground transition-all duration-300 md:p-7",
                isActive && "scale-[1.02] ring-4 ring-tomato",
                active !== null && !isActive && "opacity-50",
                audio.loading === `s-${i}` && "shimmer",
              )}
            >
              <button type="button" className="block w-full text-left" onClick={() => { if (playing) { void playFrom(i); } else { void audio.play(`s-${i}`, { voiceId: voice, speed, text: s.de }); } }}>
                <span className="flex items-center gap-1 text-xs font-bold opacity-50"><Volume2 className="h-3.5 w-3.5" />{i + 1}/5 · tap to hear</span>
                <p className={cn("display-fx mt-1 leading-snug", step === 2 ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl")}>
                  <Typewriter segments={segmentsFor(i)} animKey={`${accent}-${story.id}-${step}-${i}`} duration={700} />
                </p>
              </button>
              {step === 1 && sp !== undefined && (
                <div className="mt-4 rounded-xl bg-secondary p-3 text-secondary-foreground">
                  <p className="flex gap-2"><Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />{sp.tip.native}</p>
                  <p className="mt-1 text-xs opacity-60">{sp.tip.english}</p>
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => { void audio.play(`r-${i}`, { voiceId: NATIVE_VOICE, speed: REPEAT_SPEED, text: s.de }); }}
                  className={cn("btn btn-secondary relative h-9 overflow-hidden px-3 text-sm", audio.loading === `r-${i}` && "shimmer")}
                >
                  <Repeat className="h-4 w-4" /> Repeat after me
                </button>
                <Recorder compact />
                <button
                  type="button"
                  onClick={() => { setRevealed((r) => (r.includes(i) ? r.filter((x) => x !== i) : [...r, i])); }}
                  className="btn btn-ghost h-9 px-3 text-sm"
                >
                  {revealed.includes(i) ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}{revealed.includes(i) ? "Hide meaning" : "Show meaning"}
                </button>
              </div>
              {revealed.includes(i) && <p className="mt-3 animate-in fade-in text-sm italic opacity-80">“{s.en}”</p>}
            </div>
          );
        })}
      </div>

      {next !== undefined && (
        <div className="themed-card mt-10 flex flex-col items-center gap-4 rounded-[var(--radius)] bg-card p-8 text-center text-card-foreground">
          <Mascot mood="cheer" say="Toll! Ready for another?" />
          <Link to="/stories/$storyId" params={{ storyId: next.id }} className="flex max-w-full items-center gap-3 rounded-2xl px-6 py-4 text-left font-black" style={{ background: next.tint }}>
            <span className="text-3xl">{next.emoji}</span>
            <span className="min-w-0 text-balance">Next: {next.titleDe}</span><ArrowRight className="h-5 w-5 shrink-0" />
          </Link>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-16 z-30 flex justify-center px-5 md:bottom-6">
        <button
          type="button"
          onClick={() => { if (playing) { stopPlayback(); } else { void playFrom(0); } }}
          className="btn btn-primary h-14 gap-3 px-6 text-base shadow-2xl"
        >
          {playing ? <><Pause className="h-5 w-5" fill="currentColor" /> Pause</> : <><Play className="h-5 w-5" fill="currentColor" /> Play story</>}
          <span className="rounded-full bg-primary-foreground/20 px-3 py-1 text-xs">{step === 0 ? "Langsam · 0.8×" : step === 1 ? "0.9×" : "1.0×"}</span>
        </button>
      </div>
    </div>
  );
}
