import { useRef, useState } from "react";
import type { ReactElement } from "react";

import { cn } from "@/lib/utils";

export function Recorder({ compact = false }: { compact?: boolean }): ReactElement {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);

  async function start(): Promise<void> {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks: Array<Blob> = [];
    rec.ondataavailable = (e): void => {
      chunks.push(e.data);
    };
    rec.onstop = (): void => {
      setUrl(URL.createObjectURL(new Blob(chunks)));
      stream.getTracks().forEach((t) => {
        t.stop();
      });
    };
    rec.start();
    recRef.current = rec;
    setRecording(true);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (recording) {
            recRef.current?.stop();
            setRecording(false);
          } else {
            void start();
          }
        }}
        className={cn(
          "rounded-full border-2 border-current font-semibold transition",
          compact ? "px-3 py-1.5 text-sm" : "px-5 py-2.5",
          recording ? "animate-pulse bg-destructive text-destructive-foreground" : "hover:bg-accent",
        )}
      >
        {recording ? "■ Stop" : "🎙️ Record yourself"}
      </button>
      {url !== null && <audio controls src={url} className="h-9 max-w-full" />}
    </div>
  );
}
