import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { BookOpen, Flame, LogOut, Map as MapIcon, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import type { ReactElement, ReactNode } from "react";

import { Flag } from "@/components/Flag";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SnailLogo } from "@/components/Logo";
import { useTheme } from "@/components/ThemeSwitcher";
import { ACCENTS } from "@/content/stories";
import type { AccentId } from "@/content/types";
import { supabase } from "@/integrations/supabase/client";
import { useAccent, useStreak } from "@/lib/prefs";
import { useUser } from "@/lib/session";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/path", label: "Path", icon: MapIcon, isNew: false },
  { to: "/phrases", label: "Phrases", icon: MessageCircle, isNew: false },
  { to: "/stories", label: "Stories", icon: BookOpen, isNew: true },
] as const;

export function Wordmark({ compact = false }: { compact?: boolean }): ReactElement {
  return (
    <Link to="/" className="flex items-center gap-2">
      <SnailLogo className="h-9 w-12 text-current" />
      <span className={cn("display-fx text-2xl font-black tracking-tight", compact && "max-[430px]:sr-only")}>LANGSAM</span>
    </Link>
  );
}

export function StreakBadge(): ReactElement {
  const streak = useStreak();
  return (
    <span
      title={streak.today ? "You practiced today!" : "Practice today to keep your streak"}
      className={cn("flex h-9 items-center gap-1 rounded-full border border-border bg-card px-3 text-sm font-bold", !streak.today && "opacity-60")}
    >
      <Flame className="h-4 w-4 text-tomato" strokeWidth={2.25} /> {streak.count}
    </span>
  );
}

export function AccountButton(): ReactElement {
  const user = useUser();
  if (user === null) {
    return (
      <Link to="/auth" className="inline-flex h-9 items-center rounded-full bg-foreground px-4 text-sm font-bold text-background">
        Log in
      </Link>
    );
  }
  const initial = (user.email ?? "?").slice(0, 1).toUpperCase();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-sm font-black text-background"
      >
        {initial}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel className="max-w-[16rem] truncate font-normal">{user.email ?? "Signed in"}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => {
            void supabase.auth.signOut();
          }}
        >
          <LogOut className="mr-2 h-4 w-4" /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function AppShell({ children, requireAccent = true, title }: { children: (accent: AccentId) => ReactNode; requireAccent?: boolean; title?: string }): ReactElement {
  const [theme] = useTheme();
  const [accent, , ready] = useAccent();
  const navigate = useNavigate();
  const pathname = useLocation({ select: (l) => l.pathname });

  useEffect(() => {
    if (requireAccent && ready && accent === null) {
      void navigate({ to: "/start" });
    }
  }, [ready, accent, requireAccent, navigate]);

  const meta = ACCENTS.find((a) => a.id === accent);

  return (
    <div data-theme={theme} className="themed-page min-h-screen pb-24 text-foreground md:pb-12">
      <header className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-5 pt-5">
        <Wordmark compact />
        <div className="flex items-center gap-2">
          <StreakBadge />
          <AccountButton />
          {meta !== undefined && (
            <Link to="/start" onClick={() => { window.sessionStorage.setItem("langsam-return", pathname); }} className="inline-flex h-9 items-center rounded-full border border-border bg-card px-3" title="Change accent">
              <Flag id={meta.id} className="h-4 w-6" />
              <span className="sr-only">{meta.label}</span>
            </Link>
          )}
        </div>
      </header>
      <nav className="mx-auto mt-5 hidden max-w-3xl gap-2 px-5 md:flex">
        {TABS.map((t) => (
          <Link
            key={t.to}
            to={t.to}
            className="flex items-center gap-2 rounded-full px-4 py-2 font-bold transition hover:bg-accent/40"
            activeProps={{ className: "bg-foreground text-background hover:bg-foreground" }}
          >
            <t.icon className="h-4 w-4" strokeWidth={2.25} /> {t.label}
            {t.isNew && <span className="rounded-full bg-tomato px-1.5 text-[10px] font-black uppercase text-primary-foreground">New</span>}
          </Link>
        ))}
      </nav>
      <main className="mx-auto max-w-3xl px-5 pt-6">
        {title !== undefined && <h1 className="display-fx mb-6 text-3xl font-black md:text-4xl">{title}</h1>}
        {accent === null ? null : children(accent)}
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-border bg-card/95 py-2 text-card-foreground backdrop-blur md:hidden">
        {TABS.map((t) => (
          <Link key={t.to} to={t.to} className="relative flex flex-col items-center px-4 text-xs font-bold opacity-60" activeProps={{ className: "opacity-100 text-primary" }}>
            <t.icon className="mb-0.5 h-6 w-6" strokeWidth={2} />
            {t.label}
            {t.isNew && <span className="absolute -top-1 right-1 h-2 w-2 rounded-full bg-tomato" />}
          </Link>
        ))}
      </nav>
    </div>
  );
}
