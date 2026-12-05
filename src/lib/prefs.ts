import { useEffect, useState } from "react";
import { z } from "zod";

import { isAccentId } from "@/content/stories";
import type { AccentId } from "@/content/types";

const ACCENT_KEY = "langsam-accent";
const PROGRESS_KEY = "langsam-progress";

export function useAccent(): [AccentId | null, (a: AccentId) => void, boolean] {
  const [accent, setAccent] = useState<AccentId | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    function sync(): void {
      const saved = window.localStorage.getItem(ACCENT_KEY);
      if (isAccentId(saved)) {
        setAccent(saved);
      }
      setReady(true);
    }
    sync();
    window.addEventListener("langsam-progress", sync);
    return (): void => {
      window.removeEventListener("langsam-progress", sync);
    };
  }, []);
  function update(a: AccentId): void {
    setAccent(a);
    window.localStorage.setItem(ACCENT_KEY, a);
    window.dispatchEvent(new Event("langsam-sync"));
  }
  return [accent, update, ready];
}

export interface Progress {
  [storyKey: string]: Array<number> | undefined;
}

const progressSchema = z.record(z.string(), z.array(z.number()));

function readProgress(): Record<string, Array<number>> {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (raw === null) {
      return {};
    }
    const parsed = progressSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : {};
  } catch {
    return {};
  }
}

export function useProgress(): [Progress, (storyKey: string, step: number) => boolean] {
  const [progress, setProgress] = useState<Progress>({});
  useEffect(() => {
    function sync(): void {
      setProgress(readProgress());
    }
    sync();
    window.addEventListener("langsam-progress", sync);
    return (): void => {
      window.removeEventListener("langsam-progress", sync);
    };
  }, []);
  // Marks a step visited; returns true when it is the first visit.
  function mark(storyKey: string, step: number): boolean {
    const current = readProgress();
    const steps = current[storyKey] ?? [];
    if (steps.includes(step)) {
      return false;
    }
    const next = { ...current, [storyKey]: [...steps, step] };
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    setProgress(next);
    recordActivity();
    window.dispatchEvent(new Event("langsam-sync"));
    return true;
  }
  return [progress, mark];
}

const STREAK_KEY = "langsam-streak";

export interface Streak {
  count: number;
  last: string | null;
  today: boolean;
}

function dayString(d: Date): string {
  return d.toISOString().slice(0, 10);
}

const streakSchema = z.object({ count: z.number(), last: z.string().nullable() });

function readStreak(): Streak {
  try {
    const raw = window.localStorage.getItem(STREAK_KEY);
    const parsed = streakSchema.safeParse(raw === null ? null : JSON.parse(raw));
    if (parsed.success) {
      const { count, last } = parsed.data;
      const today = dayString(new Date());
      const yesterday = dayString(new Date(Date.now() - 86_400_000));
      if (last !== today && last !== yesterday) {
        return { count: 0, last, today: false };
      }
      return { count, last, today: last === today };
    }
  } catch {
    // ignore corrupt storage
  }
  return { count: 0, last: null, today: false };
}

// Records practice today; call on any meaningful learning action.
export function recordActivity(): void {
  const s = readStreak();
  if (s.today) {
    return;
  }
  const next = { count: s.count + 1, last: dayString(new Date()) };
  window.localStorage.setItem(STREAK_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("langsam-streak"));
  window.dispatchEvent(new Event("langsam-sync"));
}

export function useStreak(): Streak {
  const [streak, setStreak] = useState<Streak>({ count: 0, last: null, today: false });
  useEffect(() => {
    function sync(): void {
      setStreak(readStreak());
    }
    sync();
    window.addEventListener("langsam-streak", sync);
    return (): void => {
      window.removeEventListener("langsam-streak", sync);
    };
  }, []);
  return streak;
}
