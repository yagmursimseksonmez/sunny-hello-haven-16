import type { ReactElement } from "react";

import { cn } from "@/lib/utils";

export type Mood = "happy" | "cheer" | "sleepy" | "think";

// Lenti, the LANGSAM snail — its shell is a speech bubble.
export function Mascot({ mood = "happy", say, className }: { mood?: Mood; say?: string; className?: string }): ReactElement {
  const eye = mood === "sleepy" ? "M0 0 h6" : null;
  return (
    <div className={cn("flex items-end gap-2", className)}>
      <svg viewBox="0 0 120 90" className={cn("h-20 w-28 shrink-0", mood === "cheer" && "animate-bounce")} aria-hidden="true">
        <path d="M8 78 Q6 66 22 66 L82 66 Q94 66 100 54 L106 42 Q110 34 116 38 L112 58 Q104 78 84 78 Z" fill="var(--secondary)" stroke="currentColor" strokeWidth="3" />
        <path d="M104 40 L100 22 M112 40 L118 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="20" r="4" fill="currentColor" />
        <circle cx="118" cy="22" r="4" fill="currentColor" />
        {eye === null ? (
          <>
            <circle cx="104" cy="50" r="2.5" fill="currentColor" />
            <path d={mood === "think" ? "M100 60 h8" : "M99 58 q5 5 10 0"} stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <path d="M100 50 h7 M100 59 h7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        )}
        <path d="M24 8 H76 Q88 8 88 20 V48 Q88 60 76 60 H40 L26 72 L30 60 Q14 60 14 48 V20 Q14 8 24 8 Z" fill="var(--primary)" stroke="currentColor" strokeWidth="3" />
        <path d="M51 34 m-12 0 a12 12 0 1 0 24 0 a9 9 0 1 0 -18 0 a5 5 0 1 0 10 0" fill="none" stroke="var(--primary-foreground)" strokeWidth="3" strokeLinecap="round" />
        {mood === "sleepy" && <text x="92" y="16" fontSize="12" fill="currentColor">z</text>}
      </svg>
      {say !== undefined && (
        <div className="relative mb-8 rounded-2xl border-2 border-current bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-sm">
          {say}
        </div>
      )}
    </div>
  );
}
