import type { ReactElement } from "react";

import type { AccentId } from "@/content/types";
import { cn } from "@/lib/utils";

// One-colour, hand-cut flag on a pole (inspired by risograph poster flags).
const FLAG_PATH = "M14 10 C30 4 44 16 60 10 C70 6 78 6 86 8 L80 26 L88 46 C78 44 70 44 60 48 C44 54 30 42 14 48 Z";

function Emblem({ id }: { id: AccentId }): ReactElement {
  const knock = "var(--flag-knock, var(--card))";
  switch (id) {
    case "hi":
      return (
        <g stroke={knock} strokeWidth="2.2" fill="none">
          <circle cx="48" cy="28" r="9" />
          {[0, 45, 90, 135].map((a) => <line key={a} x1="48" y1="19" x2="48" y2="37" transform={`rotate(${a} 48 28)`} />)}
        </g>
      );
    case "tr":
      return (
        <g fill={knock}>
          <circle cx="44" cy="28" r="9" />
          <circle cx="47.5" cy="28" r="7.4" fill="currentColor" />
          <path d="M56 22 l1.8 4.2 4.6 0.3 -3.5 3 1.1 4.5 -4 -2.4 -4 2.4 1.1 -4.5 -3.5 -3 4.6 -0.3 Z" />
        </g>
      );
    case "pl":
      return <path d="M14 30 C30 24 44 36 60 30 C70 26 78 26 84 27 L88 46 C78 44 70 44 60 48 C44 54 30 42 14 48 Z" fill={knock} />;
    case "us":
      return (
        <g fill={knock}>
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={22 + c * 6} cy={16 + r * 6} r="1.6" />))}
          {[0, 1, 2].map((i) => <path key={i} d={`M42 ${17 + i * 9} C52 ${13 + i * 9} 64 ${21 + i * 9} 80 ${15 + i * 9}`} stroke={knock} strokeWidth="2.6" fill="none" />)}
          <path d="M18 40 C34 36 48 46 66 40 C72 38 78 38 84 39" stroke={knock} strokeWidth="2.6" fill="none" />
        </g>
      );
    case "es":
      return <path d="M14 22 C30 16 44 28 60 22 C70 18 78 18 83 19 L85 35 C78 33 70 33 60 37 C44 43 30 31 14 37 Z" fill={knock} />;
    case "fr":
      return <path d="M38 8 C42 8 46 10 50 11 L50 51 C46 52 42 52 38 50 Z" fill={knock} />;
    case "ru":
      return (
        <g stroke={knock} strokeWidth="2.6" fill="none">
          <path d="M14 24 C30 18 44 30 60 24 C70 20 78 20 84 21" />
          <path d="M14 34 C30 28 44 40 60 34 C70 30 78 30 85 31" />
        </g>
      );
    default:
      return <g />;
  }
}

export function Flag({ id, className }: { id: AccentId; className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 96 72" className={cn("text-tomato", className)} aria-hidden="true">
      <line x1="12" y1="6" x2="12" y2="68" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="12" cy="6" r="3.5" fill="currentColor" />
      <path d={FLAG_PATH} fill="currentColor" />
      <Emblem id={id} />
      {[[24, 62], [40, 66], [58, 63], [74, 67], [86, 61]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r="1.6" fill="currentColor" />)}
    </svg>
  );
}
