import type { User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";

const SessionContext = createContext<User | null>(null);

export function useUser(): User | null {
  return useContext(SessionContext);
}

const LOCAL_KEYS = { accent: "langsam-accent", progress: "langsam-progress", streak: "langsam-streak" };
const progressSchema = z.record(z.string(), z.array(z.number()));
const streakSchema = z.object({ count: z.number(), last: z.string().nullable() });

interface LocalState {
  accent: string | null;
  progress: Record<string, Array<number>>;
  streak: { count: number; last: string | null };
}

function readLocal(): LocalState {
  const p = progressSchema.safeParse(JSON.parse(window.localStorage.getItem(LOCAL_KEYS.progress) ?? "{}"));
  const s = streakSchema.safeParse(JSON.parse(window.localStorage.getItem(LOCAL_KEYS.streak) ?? "null"));
  return {
    accent: window.localStorage.getItem(LOCAL_KEYS.accent),
    progress: p.success ? p.data : {},
    streak: s.success ? s.data : { count: 0, last: null },
  };
}

async function pushLocal(userId: string): Promise<void> {
  const local = readLocal();
  await supabase.from("user_progress").upsert({
    user_id: userId,
    accent: local.accent,
    progress: local.progress,
    streak_count: local.streak.count,
    streak_last: local.streak.last,
    updated_at: new Date().toISOString(),
  });
}

async function pullAndMerge(userId: string): Promise<void> {
  const { data } = await supabase.from("user_progress").select("*").eq("user_id", userId).maybeSingle();
  if (data !== null) {
    const local = readLocal();
    const remote = progressSchema.safeParse(data.progress);
    const merged = { ...local.progress };
    if (remote.success) {
      for (const [k, steps] of Object.entries(remote.data)) {
        merged[k] = Array.from(new Set([...(merged[k] ?? []), ...steps]));
      }
    }
    window.localStorage.setItem(LOCAL_KEYS.progress, JSON.stringify(merged));
    const useRemoteStreak = data.streak_last !== null && (local.streak.last === null || data.streak_last > local.streak.last || data.streak_count > local.streak.count);
    if (useRemoteStreak) {
      window.localStorage.setItem(LOCAL_KEYS.streak, JSON.stringify({ count: data.streak_count, last: data.streak_last }));
    }
    if (local.accent === null && data.accent !== null) {
      window.localStorage.setItem(LOCAL_KEYS.accent, data.accent);
    }
    window.dispatchEvent(new Event("langsam-progress"));
    window.dispatchEvent(new Event("langsam-streak"));
  }
  await pushLocal(userId);
}

export function SessionProvider({ children }: { children: ReactNode }): ReactElement {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      const next = session?.user ?? null;
      setUser(next);
      if (next !== null && (event === "SIGNED_IN" || event === "INITIAL_SESSION")) {
        void pullAndMerge(next.id);
      }
    });
    return (): void => {
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    let timer = 0;
    function schedule(): void {
      if (user === null) {
        return;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (user !== null) {
          void pushLocal(user.id);
        }
      }, 1500);
    }
    window.addEventListener("langsam-sync", schedule);
    return (): void => {
      window.clearTimeout(timer);
      window.removeEventListener("langsam-sync", schedule);
    };
  }, [user]);

  return <SessionContext.Provider value={user}>{children}</SessionContext.Provider>;
}
