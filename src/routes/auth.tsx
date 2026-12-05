import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { BackLink } from "@/components/BackLink";
import { useEffect, useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { z } from "zod";

import { Wordmark } from "@/components/AppShell";
import { Mascot } from "@/components/Mascot";
import { useTheme } from "@/components/ThemeSwitcher";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/lib/session";
import { cn } from "@/lib/utils";

const searchSchema = z.object({ mode: z.enum(["login", "signup"]).optional() });

export const Route = createFileRoute("/auth")({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "Log in or sign up — LANGSAM" },
      { name: "description", content: "Create a free LANGSAM account to keep your streak and story progress on every device." },
      { property: "og:title", content: "Log in or sign up — LANGSAM" },
      { property: "og:description", content: "Keep your streak and progress on every device." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

function AuthPage(): ReactElement {
  const { mode: initial } = Route.useSearch();
  const [theme] = useTheme();
  const [mode, setMode] = useState<"login" | "signup">(initial ?? "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const user = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (user !== null) {
      void navigate({ to: "/path" });
    }
  }, [user, navigate]);

  async function submit(e: SyntheticEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const result =
      mode === "signup"
        ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } })
        : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (result.error !== null) {
      setError(result.error.message);
      return;
    }
    if (mode === "signup" && result.data.session === null) {
      setSent(true);
    }
  }

  async function google(): Promise<void> {
    setError(null);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if ("error" in result && result.error !== undefined && result.error !== null) {
      setError(result.error.message);
    }
  }

  const input = "w-full rounded-2xl border-2 border-border bg-card px-4 py-3.5 text-card-foreground outline-none transition focus:border-primary";

  return (
    <div data-theme={theme} className="themed-page min-h-screen px-5 pb-16 pt-5 text-foreground">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BackLink
            to="/"
            label="Back"
            onClick={(e) => {
              if (window.history.length > 1) {
                e.preventDefault();
                window.history.back();
              }
            }}
          />
          <span className="hidden sm:block"><Wordmark /></span>
        </div>
        <button type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setSent(false); }} className="rounded-2xl border-2 border-current px-4 py-2 text-sm font-black uppercase tracking-wide">
          {mode === "login" ? "Sign up" : "Log in"}
        </button>
      </div>
      <div className="mx-auto mt-12 max-w-sm">
        <Mascot mood={sent ? "cheer" : "happy"} say={sent ? "Check your inbox to confirm!" : mode === "login" ? "Willkommen zurück!" : "Save your streak forever."} />
        <h1 className="display-fx mt-6 text-center text-3xl font-black">{mode === "login" ? "Log in" : "Create your profile"}</h1>
        {sent ? (
          <p className="mt-6 rounded-2xl bg-secondary p-4 text-center text-secondary-foreground">
            We sent a confirmation link to <strong>{email}</strong>. Open it, then come back to log in.
          </p>
        ) : (
          <form onSubmit={(e) => { void submit(e); }} className="mt-6 space-y-3">
            <input type="email" required autoComplete="email" placeholder="Email" value={email} onChange={(e) => { setEmail(e.target.value); }} className={input} />
            <input type="password" required minLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="Password" value={password} onChange={(e) => { setPassword(e.target.value); }} className={input} />
            {error !== null && <p role="alert" className="text-sm font-bold text-destructive">{error}</p>}
            <button type="submit" disabled={busy} className={cn("w-full rounded-2xl bg-primary py-3.5 font-black uppercase tracking-wide text-primary-foreground shadow-[0_5px_0_color-mix(in_oklab,var(--primary)_60%,black)] transition active:translate-y-1 active:shadow-none", busy && "opacity-60")}>
              {busy ? "…" : mode === "login" ? "Log in" : "Create account"}
            </button>
            <div className="flex items-center gap-3 py-2 text-xs font-bold uppercase opacity-50">
              <span className="h-px flex-1 bg-current" /> or <span className="h-px flex-1 bg-current" />
            </div>
            <button type="button" onClick={() => { void google(); }} className="w-full rounded-2xl border-2 border-border bg-card py-3.5 font-black text-card-foreground transition hover:border-primary">
              Continue with Google
            </button>
          </form>
        )}
        <p className="mt-8 text-center text-xs opacity-60">
          No account needed to practice — <Link to="/start" className="font-bold underline">try it first</Link>.
        </p>
      </div>
    </div>
  );
}
