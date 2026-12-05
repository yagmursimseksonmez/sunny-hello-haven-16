import { useEffect, useState } from "react";
import type { ReactElement } from "react";

import type { Segment } from "@/lib/phrases";
import { cn } from "@/lib/utils";

function graphemes(text: string): Array<string> {
  const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  return Array.from(seg.segment(text), (s) => s.segment);
}

export function Typewriter({ segments, animKey, duration = 900 }: { segments: Array<Segment>; animKey: string; duration?: number }): ReactElement {
  const split = segments.map((s) => ({ ...s, chars: graphemes(s.text) }));
  const total = split.reduce((n, s) => n + s.chars.length, 0);
  const [shown, setShown] = useState(total);

  useEffect(() => {
    const perChar = Math.max(10, Math.min(55, duration / Math.max(1, total)));
    const start = performance.now();
    let frame = 0;
    function tick(now: number): void {
      const n = Math.min(total, Math.floor((now - start) / perChar));
      setShown(n);
      if (n < total) {
        frame = window.requestAnimationFrame(tick);
      }
    }
    frame = window.requestAnimationFrame(tick);
    return (): void => {
      window.cancelAnimationFrame(frame);
      setShown(total);
    };
  }, [animKey, total, duration]);

  let left = shown;
  return (
    <span>
      {split.map((s, i) => {
        const take = Math.max(0, Math.min(s.chars.length, left));
        left -= take;
        return (
          <span key={i} className={cn(s.marked && "text-tomato underline decoration-tomato/40 decoration-4 underline-offset-8")}>
            {s.chars.slice(0, take).join("")}
          </span>
        );
      })}
      {shown < total && <span className="ml-1 inline-block w-[3px] animate-pulse bg-current align-baseline">&nbsp;</span>}
    </span>
  );
}
