import { createServerFn } from "@tanstack/react-start";

import { allGermanTexts } from "@/lib/allowed-texts";
import { ALLOWED_SPEEDS, allVoiceIds } from "@/lib/voices";

interface TtsInput {
  voiceId: string;
  speed: number;
  text: string;
}

function validate(input: TtsInput): TtsInput {
  if (!allVoiceIds().includes(input.voiceId)) {
    throw new Error("Unknown voice");
  }
  if (!ALLOWED_SPEEDS.includes(input.speed)) {
    throw new Error("Bad speed");
  }
  if (!allGermanTexts().includes(input.text)) {
    throw new Error("Unknown text");
  }
  return input;
}

export const getClipUrl = createServerFn({ method: "POST" })
  .validator((input: TtsInput) => validate(input))
  .handler(async ({ data }): Promise<{ url: string | null }> => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const bucket = supabaseAdmin.storage.from("tts-cache");
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(`${data.voiceId}|${data.speed}|${data.text}`),
      );
      const hash = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
      const path = `${data.voiceId}/${hash}.mp3`;

      const existing = await bucket.createSignedUrl(path, 3600);
      if (existing.data !== null) {
        return { url: existing.data.signedUrl };
      }

      const key = process.env["ELEVENLABS"];
      if (key === undefined || key === "") {
        return { url: null };
      }
      const res = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${data.voiceId}?output_format=mp3_44100_128`,
        {
          method: "POST",
          headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
          body: JSON.stringify({
            text: data.text,
            model_id: "eleven_multilingual_v2",
            voice_settings: { speed: data.speed, stability: 0.5, similarity_boost: 0.75 },
          }),
        },
      );
      if (!res.ok) {
        process.stderr.write(`ElevenLabs ${res.status}: ${await res.text()}\n`);
        return { url: null };
      }
      const audio = new Uint8Array(await res.arrayBuffer());
      const up = await bucket.upload(path, audio, { contentType: "audio/mpeg", upsert: true });
      if (up.error !== null) {
        process.stderr.write(`upload: ${up.error.message}\n`);
        return { url: null };
      }
      const signed = await bucket.createSignedUrl(path, 3600);
      return { url: signed.data?.signedUrl ?? null };
    } catch (error) {
      process.stderr.write(`tts failed: ${String(error)}\n`);
      return { url: null };
    }
  });
