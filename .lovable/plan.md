# Realistic UI polish: true-colour flags, consistent icons, no cut text

## 1. Minimal flags in real national colours
- Replace the red hand-drawn poster flags with simple, flat rectangular flags (rounded corners, thin hairline border) drawn in each country's real colours: India, Turkey, Poland, USA, Spain, France, Russia.
- Simplified detail only (e.g. a plain wheel for India, crescent + star for Turkey, a simplified stars block for the USA); no pole, no wavy outline, no dots.
- Same flag shows everywhere: accent picker, header accent button, phrases page.

## 2. One consistent icon set
- Swap every emoji and text arrow used as a UI icon for matching line icons (one family, same stroke and size): tabs (Path, Phrases, Stories), streak flame, lock, play/pause, listen/speaker, back, next/previous arrows, mic/record, check marks.
- Emoji stays only where it is part of the fun content (confetti burst, Lenti's speech bubble text), not on buttons.

## 3. Realistic, consistent buttons and controls
- One button system: primary (solid black), secondary (outlined), ghost (text), all with the same heights (44px touch target on phone), radius, icon spacing and pressed/disabled states.
- Replace the loose text links on the phrase stepper ("Back", "Next step →") and story footer with proper buttons.
- Tidy cards: consistent padding, softer real shadows, no oversized blurry glows.

## 4. Fix cut-off text everywhere
- Home headline: the silver shimmer clips the bottoms of letters (the "g" and "y" in "get" / "your"); add line-height and padding so descenders show.
- Go through every page on phone and desktop (home, sign in, accent picker, path, phrases, stories list, story reader) and fix any clipped, overflowing or truncated labels, long German titles and speech bubbles, letting them wrap instead of cutting.

## 5. Check
- Screenshot every page at phone and desktop sizes, plus an automatic scan for any element whose text overflows; run lint.

## Technical details
- Flags: rewrite `src/components/Flag.tsx` as flat SVGs (viewBox 3:2) with fixed hex colours scoped to the flag (national colours are content, not theme tokens).
- Icons: use `lucide-react` (already installed) across `AppShell`, `path`, `phrases`, `stories/$storyId`, `Recorder`.
- Buttons: add consistent variants via the existing shadcn `Button` and replace ad-hoc `<button>` classes.
- Headline clipping: adjust `h1.display-fx` line-height / padding-bottom in `styles.css`.
