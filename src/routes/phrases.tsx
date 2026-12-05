import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactElement } from "react";

import { AppShell } from "@/components/AppShell";
import { Flag } from "@/components/Flag";
import { Recorder } from "@/components/Recorder";
import { Typewriter } from "@/components/Typewriter";
import { ACCENTS, CONTENT } from "@/content/stories";
import type { AccentId } from "@/content/types";
import { useAudio } from "@/lib/audio";
import { PHRASES, STEP_NAMES, parseBridge } from "@/lib/phrases";
import type { Segment } from "@/lib/phrases";
import { useAccent, useProgress } from "@/lib/prefs";
import { cn } from "@/lib/utils";
import { NATIVE_VOICE, REPEAT_SPEED, STEP_SPEEDS, voiceForStep } from "@/lib/voices";

export const Route = createFileRoute("/phrases")({
  head: () => ({
    meta: [
      { title: "Phrase warm-up — LANGSAM" },
      { name: "description", content: "Six everyday German phrases, from your accent to real German in three steps." },
      { property: "og:title", content: "Phrase warm-up — LANGSAM" },
      { property: "og:description", content: "Six everyday German phrases in three steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AppShell>{(accent) => <Phrases accent={accent} />}</AppShell>,
});

function Phrases({ accent }: { accent: AccentId }): ReactElement {
  const [, setAccent] = useAccent();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [, mark] = useProgress();
  const { play, loading } = useAudio();
  const phrase = PHRASES[phraseIdx] ?? PHRASES[0];
  if (phrase === undefined) {
    return <div />;
  }
  const sp = CONTENT[accent].phrases[phrase.id];
  const segments: Array<Segment> = step === 0 ? [{ text: sp.heard, marked: false }] : step === 1 ? parseBridge(sp.bridge) : [{ text: phrase.german, marked: false }];

  function goTo(next: number): void {
    setStep(next);
    mark(`phrase:${phrase?.id ?? ""}`, next);
  }

  return (
    <div>
      <section className="mb-6">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">I speak with a… accent</h2>
        <div className="flex flex-wrap gap-2">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                setAccent(a.id);
                setStep(0);
              }}
              className={cn("rounded-full border-2 px-4 py-2 font-bold transition", accent === a.id ? "border-foreground bg-foreground text-background" : "border-current/30 hover:border-current")}
            >
              <Flag id={a.id} className="-my-1 mr-1 inline h-6 w-8 align-middle" />
              <span className="sr-only">{a.flag}</span>
              {a.label}
            </button>
          ))}
        </div>
      </section>
      <section className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {PHRASES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPhraseIdx(i);
              setStep(0);
            }}
            className={cn("shrink-0 rounded-xl border-2 px-3 py-2 text-left transition", i === phraseIdx ? "border-current bg-foreground text-background" : "border-current/25 hover:border-current")}
          >
            <span className="block text-[11px] opacity-70">{p.meaning}</span>
            <span className="block text-sm font-bold">{p.german}</span>
          </button>
        ))}
      </section>
      <article className="themed-card relative overflow-hidden rounded-[var(--radius)] bg-card p-6 text-card-foreground md:p-10">
        <div className="mb-8">
          <div className="relative h-2 rounded-full bg-muted">
            <div className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-700 ease-out" style={{ width: `${((step + 1) / 3) * 100}%` }} />
          </div>
          <ol className="mt-2 grid grid-cols-3 gap-2">
            {STEP_NAMES.map((name, i) => (
              <li key={name}>
                <button type="button" onClick={() => { goTo(i); }} className={cn("w-full text-left text-xs font-bold md:text-sm", i === step ? "" : "opacity-50")}>
                  {i + 1}. {name}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-sm opacity-60">“{phrase.meaning}”</p>
        <p className={cn("display-fx mt-2 min-h-[1.2em] leading-tight", step === 2 ? "text-5xl md:text-7xl" : "text-4xl md:text-6xl")}>
          <Typewriter segments={segments} animKey={`${accent}-${phrase.id}-${step}`} />
        </p>
        {step === 1 && (
          <div className="mt-5 rounded-xl bg-secondary p-4 text-secondary-foreground">
            <p className="text-lg">💡 {sp.tip.native}</p>
            <p className="mt-1 text-sm opacity-70">{sp.tip.english}</p>
          </div>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => { void play("listen", { voiceId: voiceForStep(accent, step), speed: STEP_SPEEDS[step] ?? 1, text: phrase.german }); }}
            className={cn("relative overflow-hidden rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground", loading === "listen" && "shimmer")}
          >
            ▶ Listen
          </button>
          <button
            type="button"
            onClick={() => { void play("repeat", { voiceId: NATIVE_VOICE, speed: REPEAT_SPEED, text: phrase.german }); }}
            className={cn("relative flex items-center gap-2 overflow-hidden rounded-full bg-card-foreground px-5 py-2.5 font-bold text-card", loading === "repeat" && "shimmer")}
          >
            🗣️ Repeat after me <span className="rounded-full bg-card/20 px-2 text-[10px] uppercase">Native voice</span>
          </button>
          <Recorder />
        </div>
        <div className="mt-8 flex justify-between border-t border-current/10 pt-6">
          <button type="button" disabled={step === 0} onClick={() => { goTo(step - 1); }} className="font-bold opacity-60 disabled:opacity-20">← Back</button>
          {step < 2 ? (
            <button type="button" onClick={() => { goTo(step + 1); }} className="font-bold text-primary">Next step →</button>
          ) : (
            <button type="button" onClick={() => { setPhraseIdx((phraseIdx + 1) % PHRASES.length); setStep(0); }} className="font-bold text-primary">Next phrase →</button>
          )}
        </div>
      </article>
    </div>
  );
}
