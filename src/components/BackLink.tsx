import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactElement } from "react";

type BackTarget = "/" | "/stories" | "/path" | "/phrases";

export function BackLink({ to, label = "Back", onClick }: { to: BackTarget; label?: string; onClick?: (e: React.MouseEvent) => void }): ReactElement {
  return (
    <Link to={to} onClick={onClick} className="btn btn-secondary h-10 px-4 text-sm">
      <ArrowLeft className="h-4 w-4" /> {label}
    </Link>
  );
}
