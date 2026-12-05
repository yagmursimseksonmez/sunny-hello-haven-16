import type { ReactElement } from "react";

export function SnailLogo({ className }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true">
      <path d="M4 40 Q4 34 12 34 L44 34 Q50 34 54 28 L58 22 Q60 18 62 20 L60 30 Q56 40 46 40 Z" fill="currentColor" opacity="0.85" />
      <path d="M57 21 L55 12 M60 21 L62 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M14 6 H44 Q50 6 50 12 V26 Q50 32 44 32 H22 L14 38 L16 32 Q8 32 8 26 V12 Q8 6 14 6 Z"
        fill="var(--primary)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M29 19 m-7 0 a7 7 0 1 0 14 0 a5 5 0 1 0 -10 0 a3 3 0 1 0 6 0" fill="none" stroke="var(--primary-foreground)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
