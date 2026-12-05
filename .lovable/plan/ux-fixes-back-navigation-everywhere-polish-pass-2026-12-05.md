# UX fixes: back navigation everywhere + polish pass

## 1. Back button on every page (main fix)
A single, consistent back control at the top-left of each page, same style everywhere (outlined pill, arrow and label):

| Page | Back goes to |
|---|---|
| Accent picker (Start) | Home |
| Sign in / Sign up | Previous page (falls back to Home) |
| Story reader | All stories (already there, becomes the shared style) |
| Path, Phrases, Stories list | No back button, since they are main tabs. Instead the current tab is clearly highlighted, and the logo returns Home |

- On phones the story reader also gets a compact back arrow in the sticky top bar, so you can always go back while scrolling.
- The browser back button and the phone back gesture keep working, with no dead ends.

## 2. Other recommended fixes (all included)
1. **Page titles:** every tab page gets a clear title ("Your path", "Phrases", "Stories") so you always know where you are.
2. **Accent switch:** tapping the flag in the top bar opens the accent picker and then returns you to the page you came from, not always to Path.
3. **Account menu:** the round initial button signs you out on one tap. It becomes a small menu (email, "Log out") so nobody logs out by accident.
4. **Story progress:** a "3 of 5 sentences heard" bar in the story header, plus a clear "Mark as done / Next story" step at the end.
5. **Phrases stepper:** after the last phrase, show a "Well done, back to Path" card instead of silently looping.
6. **Locked levels on Path:** tapping a locked level shows a short hint ("Finish Warm-up first") instead of doing nothing.
7. **Loading and errors for audio:** a spinner on the play button while audio loads, and a friendly message if it fails, instead of silence.
8. **Mic permission:** if microphone access is blocked, explain how to allow it, instead of nothing happening.
9. **Bottom menu spacing:** content never hides behind the phone bottom menu, with consistent spacing on every page.

## 3. Check
Walk through the full flow on phone and desktop (Home, Start, pick accent, Path, Phrases, Stories, story, back out again) with screenshots; test signed in; run lint.

## Technical details
- New `BackLink` component (`to` prop, optional label) using `<Link>`; Auth uses `router.history.back()` with Home fallback.
- `PageTitle` component for tab pages; account dropdown via existing shadcn `DropdownMenu`.
- Accent return: pass `?from=` search param to `/start` and navigate back to it after picking.
- Audio loading/error state from `useAudio().loading`, toast via sonner (mount `<Toaster />` in `__root`).
