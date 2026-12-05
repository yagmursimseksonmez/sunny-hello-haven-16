import type { AccentId } from "@/content/types";

export const NATIVE_VOICE = "OZx5F3Qe8k5AOBgRq4N0";

export const ACCENT_VOICES: Record<AccentId, { step1: string; step2: string }> = {
  hi: { step1: "dloMvYEKtYloiwx06kR4", step2: "xjmiS93et2c0qt5TbbL9" },
  tr: { step1: "0yPH5QBdN7W2kpLjfaL4", step2: "5T74vp31m9h8MBsFw71u" },
  pl: { step1: "rsIyAYx4m6HiW0bGxXX8", step2: "rsIyAYx4m6HiW0bGxXX8" },
  us: { step1: "hpp4J3VqNfWAUOO0d1Us", step2: "hpp4J3VqNfWAUOO0d1Us" },
  es: { step1: "OWOSLeEB7pSQlmUpTEIB", step2: "OWOSLeEB7pSQlmUpTEIB" },
  fr: { step1: "IdwOyeIEgR9IecDSHBnH", step2: "IdwOyeIEgR9IecDSHBnH" },
  ru: { step1: "n2iz50VefFBYQi0TnddP", step2: "n2iz50VefFBYQi0TnddP" },
};

export const STEP_SPEEDS = [0.8, 0.9, 1];
export const REPEAT_SPEED = 0.9;
export const ALLOWED_SPEEDS = [0.8, 0.9, 1];

export function voiceForStep(accent: AccentId, step: number): string {
  const v = ACCENT_VOICES[accent];
  if (step === 0) {
    return v.step1;
  }
  if (step === 1) {
    return v.step2;
  }
  return NATIVE_VOICE;
}

export function allVoiceIds(): Array<string> {
  return [NATIVE_VOICE, ...Object.values(ACCENT_VOICES).flatMap((v) => [v.step1, v.step2])];
}
