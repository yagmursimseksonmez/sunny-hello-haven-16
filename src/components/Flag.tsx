import type { ReactElement } from "react";

import type { AccentId } from "@/content/types";
import { cn } from "@/lib/utils";

// Minimal flat flags in real national colours (content colours, not theme tokens).
function Stripes({ colors, vertical = false }: { colors: Array<string>; vertical?: boolean }): ReactElement {
  const n = colors.length;
  return (
    <g>
      {colors.map((c, i) =>
        vertical ? (
          <rect key={`${c}${String(i)}`} x={(30 / n) * i} y="0" width={30 / n + 0.1} height="20" fill={c} />
        ) : (
          <rect key={`${c}${String(i)}`} x="0" y={(20 / n) * i} width="30" height={20 / n + 0.1} fill={c} />
        ),
      )}
    </g>
  );
}

function Body({ id }: { id: AccentId }): ReactElement {
  switch (id) {
    case "hi":
      return (
        <g>
          <Stripes colors={["#FF9933", "#FFFFFF", "#138808"]} />
          <circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" strokeWidth="0.6" />
          <circle cx="15" cy="10" r="0.5" fill="#000080" />
        </g>
      );
    case "tr":
      return (
        <g>
          <rect width="30" height="20" fill="#E30A17" />
          <circle cx="11.5" cy="10" r="5" fill="#FFFFFF" />
          <circle cx="12.8" cy="10" r="4" fill="#E30A17" />
          <path d="M17.6 10 l3.6-1.2-2.2 3.1v-3.8l2.2 3.1z" fill="#FFFFFF" />
        </g>
      );
    case "pl":
      return <Stripes colors={["#FFFFFF", "#DC143C"]} />;
    case "us":
      return (
        <g>
          <Stripes colors={["#B22234", "#FFFFFF", "#B22234", "#FFFFFF", "#B22234", "#FFFFFF", "#B22234"]} />
          <rect width="13" height="10.8" fill="#3C3B6E" />
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${String(r)}${String(c)}`} cx={2 + c * 3} cy={2.2 + r * 3.2} r="0.6" fill="#FFFFFF" />))}
        </g>
      );
    case "es":
      return (
        <g>
          <rect width="30" height="20" fill="#AA151B" />
          <rect y="5" width="30" height="10" fill="#F1BF00" />
        </g>
      );
    case "fr":
      return <Stripes vertical colors={["#0055A4", "#FFFFFF", "#EF4135"]} />;
    case "ru":
      return <Stripes colors={["#FFFFFF", "#0039A6", "#D52B1E"]} />;
    default:
      return <g />;
  }
}

export function Flag({ id, className }: { id: AccentId; className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 30 20" className={cn("overflow-hidden rounded-[3px] shadow-[0_0_0_1px_var(--border)]", className)} aria-hidden="true">
      <Body id={id} />
    </svg>
  );
}
