import type { ReactElement } from "react";

const PIECES = ["🎉", "✨", "🥨", "🐌", "🎊", "⭐", "🎉", "✨", "🎊", "⭐", "🥳", "✨"];

export function Confetti({ message }: { message: string }): ReactElement {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {PIECES.map((p, i) => (
        <span key={i} className="confetti-piece absolute top-[-10%] text-3xl" style={{ left: `${(i * 8.3) % 100}%`, animationDelay: `${(i % 4) * 0.12}s` }}>
          {p}
        </span>
      ))}
      <div className="absolute inset-x-0 top-1/3 flex justify-center">
        <span className="animate-in zoom-in fade-in rounded-full bg-foreground px-6 py-3 font-display text-2xl text-background shadow-2xl duration-500">{message}</span>
      </div>
    </div>
  );
}
