import type { AccentId } from "@/lib/phrases";

export const NATIVE_VOICE = "OZx5F3Qe8k5AOBgRq4N0";

export const ACCENT_VOICES: Record<AccentId, { step1: string; step2: string }> = {
  hi: { step1: "dloMvYEKtYloiwx06kR4", step2: "xjmiS93et2c0qt5TbbL9" },
  tr: { step1: "0yPH5QBdN7W2kpLjfaL4", step2: "5T74vp31m9h8MBsFw71u" },
  pl: { step1: "rsIyAYx4m6HiW0bGxXX8", step2: "rsIyAYx4m6HiW0bGxXX8" },
};

export const ALLOWED_SPEEDS = [0.8, 0.9, 1];

export function allVoiceIds(): Array<string> {
  return [NATIVE_VOICE, ...Object.values(ACCENT_VOICES).flatMap((v) => [v.step1, v.step2])];
}
