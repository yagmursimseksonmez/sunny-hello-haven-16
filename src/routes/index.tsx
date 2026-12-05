import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import type { ReactElement } from "react";

import { ACCENTS, PHRASES, STEP_NAMES } from "@/lib/phrases";
import type { AccentId } from "@/lib/phrases";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Accent Bridge — speak German from your own accent" },
      {
        name: "description",
        content: "Practice German in 3 steps, starting from how your Turkish, Hindi or Polish accent already sounds.",
      },
      { property: "og:title", content: "Accent Bridge — speak German from your own accent" },
      {
        property: "og:description",
        content: "Start with your own sounds and move toward real German in 3 steps.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const RATES = [0.6, 0.8, 1];

function speak(text: string, step: number): void {
  if (!("speechSynthesis" in window)) {
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "de-DE";
  utter.rate = RATES[step] ?? 1;
  window.speechSynthesis.speak(utter);
}

function Recorder(): ReactElement {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);

  async function start(): Promise<void> {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks: Array<Blob> = [];
    rec.ondataavailable = (e): void => {
      chunks.push(e.data);
    };
    rec.onstop = (): void => {
      setUrl(URL.createObjectURL(new Blob(chunks)));
      stream.getTracks().forEach((t) => {
        t.stop();
      });
    };
    rec.start();
    recRef.current = rec;
    setRecording(true);
  }

  function stop(): void {
    recRef.current?.stop();
    setRecording(false);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => {
          if (recording) {
            stop();
          } else {
            void start();
          }
        }}
        className={cn(
          "rounded-full border-2 border-foreground px-5 py-2 font-semibold transition",
          recording ? "animate-pulse bg-destructive text-destructive-foreground" : "hover:bg-accent",
        )}
      >
        {recording ? "■ Stop" : "● Record yourself"}
      </button>
      {url !== null && <audio controls src={url} className="h-10" />}
    </div>
  );
}

function Index(): ReactElement {
  const [accent, setAccent] = useState<AccentId>("tr");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [step, setStep] = useState(0);
  const phrase = PHRASES[phraseIdx] ?? PHRASES[0];
  if (phrase === undefined) {
    return <div />;
  }
  const accentSteps = phrase.steps[accent];
  const current =
    step === 2 ? { text: phrase.german, tip: "This is it — the way a native speaker says it." } : accentSteps[step === 0 ? 0 : 1];

  return (
    <main className="min-h-screen bg-background px-5 py-10 text-foreground md:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">Accent Bridge · German</p>
          <h1 className="mt-3 font-display text-5xl leading-none md:text-7xl">
            Start from <em className="text-primary">your</em> voice.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            See German written the way your accent hears it, then cross the bridge to real German in three steps.
          </p>
        </header>

        <section className="mb-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">I speak with a… accent</h2>
          <div className="flex flex-wrap gap-2">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => {
                  setAccent(a.id);
                  setStep(0);
                }}
                className={cn(
                  "rounded-full border-2 px-4 py-2 font-medium transition",
                  accent === a.id ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground",
                )}
              >
                {a.flag} {a.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {PHRASES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPhraseIdx(i);
                setStep(0);
              }}
              className={cn(
                "shrink-0 rounded-lg border px-3 py-2 text-left text-sm transition",
                i === phraseIdx ? "border-primary bg-secondary" : "border-border hover:bg-accent",
              )}
            >
              <span className="block font-semibold">{p.meaning}</span>
            </button>
          ))}
        </section>

        <article className="rounded-3xl border-2 border-foreground bg-card p-6 shadow-[8px_8px_0_var(--foreground)] md:p-10">
          <ol className="mb-8 grid grid-cols-3 gap-2">
            {STEP_NAMES.map((name, i) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => {
                    setStep(i);
                  }}
                  className="w-full text-left"
                >
                  <div className={cn("h-2 rounded-full transition", i <= step ? "bg-primary" : "bg-muted")} />
                  <span className={cn("mt-2 block text-xs font-semibold md:text-sm", i === step ? "text-foreground" : "text-muted-foreground")}>
                    {i + 1}. {name}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <p className="text-sm text-muted-foreground">“{phrase.meaning}”</p>
          <p key={`${accent}-${phrase.id}-${step}`} className="mt-2 animate-in fade-in slide-in-from-bottom-2 font-display text-5xl md:text-6xl">
            {current?.text}
          </p>
          <p className="mt-4 rounded-xl bg-secondary p-4 text-secondary-foreground">💡 {current?.tip}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                speak(phrase.german, step);
              }}
              className="rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground transition hover:opacity-90"
            >
              ▶ Listen {step < 2 ? "(slow)" : ""}
            </button>
            <Recorder />
          </div>

          <div className="mt-8 flex justify-between border-t border-border pt-6">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                setStep(step - 1);
              }}
              className="font-semibold text-muted-foreground disabled:opacity-30"
            >
              ← Back
            </button>
            {step < 2 ? (
              <button
                type="button"
                onClick={() => {
                  setStep(step + 1);
                }}
                className="font-semibold text-primary"
              >
                Next step →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPhraseIdx((phraseIdx + 1) % PHRASES.length);
                  setStep(0);
                }}
                className="font-semibold text-primary"
              >
                Next phrase →
              </button>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}
