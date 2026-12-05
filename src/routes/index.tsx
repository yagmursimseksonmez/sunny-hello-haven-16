import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";

import { ThemeSwitcher, useTheme } from "@/components/ThemeSwitcher";
import type { ReactElement } from "react";

import { SnailLogo } from "@/components/Logo";
import { ACCENTS, COMING_SOON, PHRASES, STEP_NAMES, parseBridge } from "@/lib/phrases";
import type { AccentId, Segment } from "@/lib/phrases";
import { getClipUrl } from "@/lib/tts.functions";
import { cn } from "@/lib/utils";
import { ACCENT_VOICES, NATIVE_VOICE } from "@/lib/voices";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Langsim 🐌 — German, at your speed" },
      {
        name: "description",
        content: "See and hear German the way your Turkish, Hindi or Polish accent does, then slowly fade into real German.",
      },
      { property: "og:title", content: "Langsim 🐌 — German, at your speed" },
      { property: "og:description", content: "German, at your speed. In an accent you get." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function graphemes(text: string): Array<string> {
  const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  return Array.from(seg.segment(text), (s) => s.segment);
}

function Typewriter({ segments, animKey }: { segments: Array<Segment>; animKey: string }): ReactElement {
  const split = segments.map((s) => ({ ...s, chars: graphemes(s.text) }));
  const total = split.reduce((n, s) => n + s.chars.length, 0);
  const [shown, setShown] = useState(total);

  useEffect(() => {
    setShown(0);
    const id = window.setInterval(() => {
      setShown((n) => {
        if (n >= total) {
          window.clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, 55);
    return (): void => {
      window.clearInterval(id);
    };
  }, [animKey, total]);

  let left = shown;
  return (
    <span>
      {split.map((s, i) => {
        const take = Math.max(0, Math.min(s.chars.length, left));
        left -= take;
        return (
          <span key={i} className={cn(s.marked && "text-tomato underline decoration-tomato/40 decoration-4 underline-offset-8")}>
            {s.chars.slice(0, take).join("")}
          </span>
        );
      })}
      {shown < total && <span className="ml-1 inline-block w-[3px] animate-pulse bg-foreground align-baseline">&nbsp;</span>}
    </span>
  );
}

function fallbackSpeak(text: string, speed: number): void {
  if (!("speechSynthesis" in window)) {
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE";
  u.rate = speed;
  window.speechSynthesis.speak(u);
}

interface AudioPlayer {
  play: (id: string, voiceId: string, speed: number, text: string) => Promise<void>;
  loading: string | null;
}

function useAudio(): AudioPlayer {
  const fetchClip = useServerFn(getClipUrl);
  const cache = useRef(new Map<string, string>());
  const current = useRef<HTMLAudioElement | null>(null);
  const [loading, setLoading] = useState<string | null>(null);

  async function play(id: string, voiceId: string, speed: number, text: string): Promise<void> {
    current.current?.pause();
    const key = `${voiceId}|${speed}|${text}`;
    let url = cache.current.get(key) ?? null;
    if (url === null) {
      setLoading(id);
      try {
        const res = await fetchClip({ data: { voiceId, speed, text } });
        url = res.url;
        if (url !== null) {
          cache.current.set(key, url);
        }
      } catch {
        url = null;
      }
      setLoading(null);
    }
    if (url === null) {
      fallbackSpeak(text, speed);
      return;
    }
    const audio = new Audio(url);
    current.current = audio;
    try {
      await audio.play();
    } catch {
      fallbackSpeak(text, speed);
    }
  }

  return { play, loading };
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

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => {
          if (recording) {
            recRef.current?.stop();
            setRecording(false);
          } else {
            void start();
          }
        }}
        className={cn(
          "rounded-full border-2 border-foreground px-5 py-2.5 font-semibold transition",
          recording ? "animate-pulse bg-destructive text-destructive-foreground" : "hover:bg-accent",
        )}
      >
        {recording ? "■ Stop" : "● Record yourself"}
      </button>
      {url !== null && <audio controls src={url} className="h-10 max-w-full" />}
    </div>
  );
}

const STEP_SPEEDS = [0.8, 0.9, 1];

function Index(): ReactElement {
  const [accent, setAccent] = useState<AccentId>("tr");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [celebrated, setCelebrated] = useState(false);
  const [showParty, setShowParty] = useState(false);
  const { play, loading } = useAudio();
  const [theme, setTheme] = useTheme();

  const phrase = PHRASES[phraseIdx] ?? PHRASES[0];
  if (phrase === undefined) {
    return <div />;
  }
  const sp = phrase.spellings[accent];
  const voices = ACCENT_VOICES[accent];
  const segments: Array<Segment> =
    step === 0 ? [{ text: sp.heard, marked: false }] : step === 1 ? parseBridge(sp.bridge) : [{ text: phrase.german, marked: false }];
  const stepVoice = step === 0 ? voices.step1 : step === 1 ? voices.step2 : NATIVE_VOICE;
  const stepSpeed = STEP_SPEEDS[step] ?? 1;

  function goTo(next: number): void {
    setStep(next);
    if (next === 2 && !celebrated) {
      setCelebrated(true);
      setShowParty(true);
      window.setTimeout(() => {
        setShowParty(false);
      }, 2600);
    }
  }

  return (
    <main data-theme={theme} className="themed-page min-h-screen px-5 pb-14 pt-4 text-foreground">
      <ThemeSwitcher value={theme} onChange={setTheme} />
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 mt-6 md:mt-10">
          <div className="flex items-center gap-3">
            <SnailLogo className="h-12 w-16 text-foreground" />
            <span className="display-fx text-3xl font-bold">Langsim</span>
            <span className="rounded-full bg-secondary px-2 py-0.5 font-mono text-xs uppercase tracking-widest">langsam = slow</span>
          </div>
          <h1 className="display-fx mt-6 text-5xl leading-[0.95] md:text-7xl">
            German, at <em className="text-primary">your</em> speed. In an accent you get.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground md:text-xl">
            See and hear German the way your accent does. Then we slowly fade you into real German.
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
            {COMING_SOON.map((a) => (
              <span key={a.label} className="flex cursor-not-allowed items-center gap-2 rounded-full border-2 border-dashed border-border px-4 py-2 text-muted-foreground opacity-60">
                {a.flag} {a.label}
                <span className="rounded-full bg-muted px-2 text-[10px] font-semibold uppercase tracking-wide">coming soon</span>
              </span>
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
                "shrink-0 rounded-lg border px-3 py-2 text-left transition",
                i === phraseIdx ? "border-primary bg-secondary" : "border-border hover:bg-accent",
              )}
            >
              <span className="block text-[11px] text-muted-foreground">{p.meaning}</span>
              <span className="block text-sm font-semibold">{p.german}</span>
            </button>
          ))}
        </section>

        <article className="relative overflow-hidden themed-card rounded-[var(--radius)] bg-card p-6 text-card-foreground md:p-10">
          {showParty && (
            <div className="pointer-events-none absolute inset-x-0 top-4 z-10 flex justify-center">
              <span className="animate-in zoom-in fade-in rounded-full bg-foreground px-5 py-2 font-display text-xl text-background shadow-lg">
                You made it 🎉
              </span>
            </div>
          )}

          <div className="mb-8">
            <div className="relative h-2 rounded-full bg-muted">
              <div className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-700 ease-out" style={{ width: `${((step + 1) / 3) * 100}%` }} />
            </div>
            <ol className="mt-2 grid grid-cols-3 gap-2">
              {STEP_NAMES.map((name, i) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => {
                      goTo(i);
                    }}
                    className={cn("w-full text-left text-xs font-semibold md:text-sm", i === step ? "text-card-foreground" : "text-muted-foreground")}
                  >
                    {i + 1}. {name}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <p className="text-sm text-muted-foreground">“{phrase.meaning}”</p>
          <p className={cn("display-fx mt-2 min-h-[1.2em] leading-tight", step === 2 ? "text-5xl md:text-7xl" : "text-4xl md:text-6xl")}>
            <Typewriter segments={segments} animKey={`${accent}-${phrase.id}-${step}`} />
          </p>

          {step === 0 && <p className="mt-4 text-muted-foreground">This is how your accent hears it. Say it the way it looks.</p>}
          {step === 1 && (
            <div className="mt-5 rounded-xl bg-secondary p-4 text-secondary-foreground">
              <p className="text-lg">💡 {sp.tip.native}</p>
              <p className="mt-1 text-sm opacity-70">{sp.tip.english}</p>
            </div>
          )}
          {step === 2 && <p className="mt-4 text-muted-foreground">This is real German — the way a native speaker says it.</p>}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                void play("listen", stepVoice, stepSpeed, phrase.german);
              }}
              className={cn(
                "relative overflow-hidden rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90",
                loading === "listen" && "shimmer",
              )}
            >
              ▶ Listen
            </button>
            <button
              type="button"
              onClick={() => {
                void play("repeat", NATIVE_VOICE, 0.9, phrase.german);
              }}
              className={cn(
                "relative flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-5 py-2.5 font-semibold text-background transition hover:opacity-90",
                loading === "repeat" && "shimmer",
              )}
            >
              🗣️ Repeat after me
              <span className="rounded-full bg-background/20 px-2 text-[10px] uppercase tracking-wide">Native voice</span>
            </button>
            <Recorder />
          </div>

          <div className="mt-8 flex justify-between border-t border-border pt-6">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                goTo(step - 1);
              }}
              className="font-semibold text-muted-foreground disabled:opacity-30"
            >
              ← Back
            </button>
            {step < 2 ? (
              <button
                type="button"
                onClick={() => {
                  goTo(step + 1);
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
