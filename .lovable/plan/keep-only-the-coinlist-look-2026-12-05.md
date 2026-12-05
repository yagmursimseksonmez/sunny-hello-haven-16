# Keep only the CoinList look

Make CoinList the one and only style for LANGSAM and remove the other nine (LANGSAM signature, Original, Remote, Toyto, PHS, New Orbit, Bizum, Toyto+, Escola).

## What changes for you
- Every page (home, sign in, accent picker, path, phrases, stories) always shows the CoinList style: clean white, black type, silver headline shimmer.
- The row of style buttons at the top of the app disappears.
- Anyone who previously picked another style is moved to CoinList automatically.

## Technical details
- `ThemeSwitcher.tsx`: replace with a tiny `useTheme()` that always returns `"coinlist"` (or drop the hook and hardcode `data-theme="coinlist"` in AppShell, index, auth, start); delete the switcher component and the saved `langsim-theme` preference read.
- `AppShell.tsx`: remove the `<ThemeSwitcher />` render.
- `styles.css`: delete the `[data-theme=...]` blocks for all other themes, keep `coinlist` (and base `:root` tokens).
- Quick screenshot check of home, stories and a story page on mobile and desktop; run lint.
