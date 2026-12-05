import { Mic, Square } from "lucide-react";
import { toast } from "sonner";
import { useRef, useState } from "react";
import type { ReactElement } from "react";

import { cn } from "@/lib/utils";

export function Recorder({ compact = false }: { compact?: boolean }): ReactElement {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);

  async function start(): Promise<void> {
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      toast.error("Microphone is blocked", { description: "Allow microphone access in your browser's address bar, then try again." });
      return;
    }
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
          "btn btn-secondary",
          compact && "h-9 px-3 text-sm",
          recording && "animate-pulse border-destructive bg-destructive text-destructive-foreground",
        )}
      >
        {recording ? <><Square className="h-4 w-4" fill="currentColor" /> Stop</> : <><Mic className="h-5 w-5" /> Record yourself</>}
      </button>
      {url !== null && <audio controls src={url} className="h-9 max-w-full" />}
    </div>
  );
}
