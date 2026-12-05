import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";

import { Wordmark } from "@/components/AppShell";
import { BackLink } from "@/components/BackLink";
import { Flag } from "@/components/Flag";
import { Mascot } from "@/components/Mascot";
import { useTheme } from "@/components/ThemeSwitcher";
import { ACCENTS } from "@/content/stories";
import { useAccent } from "@/lib/prefs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/start")({
  head: () => ({
    meta: [
      { title: "Pick your accent — LANGSAM" },
      { name: "description", content: "Choose the accent you understand and LANGSAM will spell German the way you hear it." },
      { property: "og:title", content: "Pick your accent — LANGSAM" },
      { property: "og:description", content: "Choose the accent you understand." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Start,
});

function Start(): ReactElement {
  const [theme] = useTheme();
  const [accent, setAccent] = useAccent();
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  useEffect(() => {
    setFrom(window.sessionStorage.getItem("langsam-return") ?? "");
  }, []);
  const returnTo = from === "/path" || from === "/phrases" || from.startsWith("/stories") ? from : "/stories";
  return (
    <div data-theme={theme} className="themed-page min-h-screen px-5 pb-16 pt-5 text-foreground">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-3">
          <Wordmark />
          <BackLink to={from === "/path" || from === "/phrases" || from === "/stories" ? from : "/"} label={from === "" ? "Home" : "Back"} />
        </div>
        <Mascot mood="think" say="Which accent do your ears understand best?" className="mt-10" />
        <h1 className="display-fx mt-6 text-4xl font-black md:text-5xl">Pick your accent</h1>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                setAccent(a.id);
                window.sessionStorage.removeItem("langsam-return");
                void navigate({ to: returnTo });
              }}
              className={cn(
                "themed-card group flex flex-col items-center gap-2 rounded-[var(--radius)] border-2 bg-card p-5 font-bold text-card-foreground transition hover:-translate-y-1",
                accent === a.id ? "border-primary" : "border-transparent",
              )}
            >
              <Flag id={a.id} className="h-12 w-[4.5rem] transition group-hover:scale-105" />
              <span className="sr-only">{a.flag}</span>
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
