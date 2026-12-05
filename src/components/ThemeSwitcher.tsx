import { useEffect, useState } from "react";
import type { ReactElement } from "react";

import { cn } from "@/lib/utils";

export const THEMES = [
  { id: "langsam", label: "LANGSAM", swatch: ["#fbe3cf", "#1d1a17"] },
  { id: "original", label: "Original", swatch: ["#f5efe2", "#e0573a"] },
  { id: "coinlist", label: "CoinList", swatch: ["#ffffff", "#111111"] },
  { id: "remote", label: "Remote", swatch: ["#1f5fe0", "#b6f03a"] },
  { id: "toyto", label: "Toyto", swatch: ["#9a4a1c", "#eee7d8"] },
  { id: "phs", label: "PHS", swatch: ["#a3195b", "#f3ead3"] },
  { id: "neworbit", label: "New Orbit", swatch: ["#e0201c", "#111111"] },
  { id: "bizum", label: "Bizum", swatch: ["#121418", "#f3c43c"] },
  { id: "toyto2", label: "Toyto+", swatch: ["#a5501f", "#111111"] },
  { id: "escola", label: "Escola", swatch: ["#c8f560", "#5aa0e0"] },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

function isThemeId(value: string | null): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}

export function useTheme(): [ThemeId, (t: ThemeId) => void] {
  const [theme, setTheme] = useState<ThemeId>("langsam");
  useEffect(() => {
    const saved = window.localStorage.getItem("langsim-theme");
    if (isThemeId(saved)) {
      setTheme(saved);
    }
  }, []);
  function update(t: ThemeId): void {
    setTheme(t);
    window.localStorage.setItem("langsim-theme", t);
  }
  return [theme, update];
}

export function ThemeSwitcher({ value, onChange }: { value: ThemeId; onChange: (t: ThemeId) => void }): ReactElement {
  return (
    <nav className="sticky top-3 z-20 mx-auto flex max-w-3xl gap-1 overflow-x-auto rounded-full border border-border bg-card/90 p-1 text-card-foreground shadow-lg backdrop-blur">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => {
            onChange(t.id);
          }}
          className={cn(
            "flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition",
            value === t.id ? "bg-card-foreground text-card" : "hover:bg-accent",
          )}
        >
          <span className="flex">
            {t.swatch.map((c) => (
              <span key={c} className="-ml-1 h-3.5 w-3.5 rounded-full border border-border first:ml-0" style={{ background: c }} />
            ))}
          </span>
          {t.label}
        </button>
      ))}
    </nav>
  );
}
