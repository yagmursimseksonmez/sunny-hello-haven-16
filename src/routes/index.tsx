import { Link, createFileRoute } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { Wordmark } from "@/components/AppShell";
import { Mascot } from "@/components/Mascot";
import { useTheme } from "@/components/ThemeSwitcher";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LANGSAM 🐌 — German, at your speed" },
      { name: "description", content: "Start with your story, in your accent. End with theirs, in German. Practice German from Hindi, Turkish, Polish, American, Spanish, French or Russian." },
      { property: "og:title", content: "LANGSAM 🐌 — German, at your speed" },
      { property: "og:description", content: "Start with your story, in your accent. End with theirs, in German." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const STEPS = [
  { n: "1", title: "Pick the accent you understand", body: "Hindi, Turkish, Polish, American, Spanish, French or Russian." },
  { n: "2", title: "Read and hear your story in your sounds", body: "German, spelled the way your ears already hear it." },
  { n: "3", title: "Fade into real German", body: "Step by step, the accent melts away. Langsam. Slowly." },
];

function Landing(): ReactElement {
  const [theme] = useTheme();
  return (
    <div data-theme={theme} className="themed-page min-h-screen text-foreground">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 pt-5">
        <Wordmark />
        <Link to="/auth" search={{ mode: "login" }} className="rounded-full border-2 border-current px-4 py-1.5 text-sm font-bold">
          Log in
        </Link>
      </header>
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:py-24">
        <div>
          <h1 className="display-fx text-5xl font-black leading-[0.92] md:text-7xl">
            German, at <em className="text-primary">your</em> speed. In an accent you get.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground md:text-xl">Start with your story, in your accent. End with theirs, in German.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/start" className="rounded-2xl bg-primary px-10 py-4 text-center text-xl font-black uppercase tracking-wide text-primary-foreground shadow-[0_6px_0_color-mix(in_oklab,var(--primary)_60%,black)] transition active:translate-y-1 active:shadow-none">
              Start
            </Link>
            <Link to="/auth" search={{ mode: "login" }} className="rounded-2xl border-2 border-current px-8 py-4 text-center text-lg font-bold">
              I already have an account
            </Link>
          </div>
        </div>
        <div className="flex justify-center">
          <Mascot mood="cheer" say="Hallo! Ich bin Lenti. Let's go slowly." className="md:scale-125" />
        </div>
      </section>
      <section className="mx-auto grid max-w-5xl gap-4 px-5 pb-20 md:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.n} className="themed-card rounded-[var(--radius)] bg-card p-6 text-card-foreground">
            <span className="display-fx text-5xl font-black text-primary">{s.n}</span>
            <h2 className="mt-3 text-xl font-bold">{s.title}</h2>
            <p className="mt-2 text-sm opacity-70">{s.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
