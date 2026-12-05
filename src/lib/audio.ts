import { useServerFn } from "@tanstack/react-start";
import { useRef, useState } from "react";

import { getClipUrl } from "@/lib/tts.functions";

export interface ClipRequest {
  voiceId: string;
  speed: number;
  text: string;
}

export interface AudioPlayer {
  // Plays a clip; resolves when it has finished (or was stopped).
  play: (id: string, clip: ClipRequest) => Promise<void>;
  prefetch: (clips: Array<ClipRequest>) => void;
  stop: () => void;
  loading: string | null;
}

function fallbackSpeak(text: string, speed: number): Promise<void> {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) {
      resolve();
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    u.rate = speed;
    u.addEventListener("end", () => {
      resolve();
    });
    u.addEventListener("error", () => {
      resolve();
    });
    window.speechSynthesis.speak(u);
  });
}

function keyOf(c: ClipRequest): string {
  return `${c.voiceId}|${c.speed}|${c.text}`;
}

export function useAudio(): AudioPlayer {
  const fetchClip = useServerFn(getClipUrl);
  const cache = useRef(new Map<string, Promise<string | null>>());
  const current = useRef<HTMLAudioElement | null>(null);
  const finish = useRef<(() => void) | null>(null);
  const [loading, setLoading] = useState<string | null>(null);

  function resolveUrl(clip: ClipRequest): Promise<string | null> {
    const key = keyOf(clip);
    const hit = cache.current.get(key);
    if (hit !== undefined) {
      return hit;
    }
    const p = fetchClip({ data: clip })
      .then((r) => r.url)
      .catch(() => null);
    cache.current.set(key, p);
    void p.then((url) => {
      if (url === null) {
        cache.current.delete(key);
      }
      return url;
    });
    return p;
  }

  function stop(): void {
    current.current?.pause();
    current.current = null;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    finish.current?.();
    finish.current = null;
  }

  async function play(id: string, clip: ClipRequest): Promise<void> {
    stop();
    setLoading(id);
    const url = await resolveUrl(clip);
    setLoading((l) => (l === id ? null : l));
    if (url === null) {
      await fallbackSpeak(clip.text, clip.speed);
      return;
    }
    const audio = new Audio(url);
    current.current = audio;
    await new Promise<void>((resolve) => {
      finish.current = resolve;
      audio.addEventListener("ended", () => {
        resolve();
      });
      audio.addEventListener("error", () => {
        void fallbackSpeak(clip.text, clip.speed).then(resolve);
      });
      audio.play().catch(() => {
        void fallbackSpeak(clip.text, clip.speed).then(resolve);
      });
    });
  }

  function prefetch(clips: Array<ClipRequest>): void {
    void clips.reduce<Promise<unknown>>((chain, c) => chain.then(() => resolveUrl(c)), Promise.resolve());
  }

  return { play, prefetch, stop, loading };
}
