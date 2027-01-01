# Phase Transition

AI-driven discovery, acceleration, risk and the AI bubble, graded on evidence. A sister site to Longevity News.

## Deploy (GitHub Pages)
1. Create a repo named `PhaseTransition`.
2. Commit every file in this folder to the root of `main`.
3. Go to Settings → Pages → Deploy from branch → `main` / root.
4. The site will be live at `https://richiebuchanan.github.io/PhaseTransition/`.

## Files
| File | Page |
|---|---|
| `index.html` | Today (home page: the Daily Five, "since your last visit," and where the big questions stand; old `#discovery-…` links redirect to the feed) |
| `start.html` | New here? (welcome tour and how the five-step evidence badge works) |
| `whatsnew.html` | What's New (daily log of additions, updates and corrections, from `phase_updates`) |
| `discoveries.html` | Discovery Feed |
| `baseline.html` | Where things stand (the big questions; formerly State of the Frontier; versioned summary) |
| `curve.html` | The Curve (forecast tracker, METR time horizons, acceleration signals) |
| `robots.html` | Robots (added Jan 1, 2027): the robots big question, the demo-vs-reality tracker from `phase_robot_tracker`, every signal tagged `robots`, and robot moments in The Record |
| `upside.html` | What Could Go Right |
| `risk.html` | What Could Go Wrong |
| `bubble.html` | Bubble Watch |
| `storyline.html` | Timeline (interactive: every story in one sentence, dot overview by category, zoom by year) |
| `timeline.html` | The Record (month-by-month since Jan 2023, with coverage grid) |
| `voices.html` | Voices & Players (people tab + companies tab) |
| `media.html` | Podcasts & Video |
| `overview.html` | About |
| `admin.html` | Password-gated intake (same password as the sister sites) |
| `src/` (not uploaded) | Editable source; `build.py` inlines the shared CSS/JS into each page |
| `daily-task-prompt.md` | Prompt for the daily scheduled task |

## Backend
- Supabase project `acxdvzcohjayvmqdaoke`, tables `phase_*`. All tables have public read access; the two queue tables have no public access. In `phase_pipeline_runs` the public can read only the finish time, not the internal notes.
- Edge function `phase-queue-submit` handles admin intake. It is password-gated and uses the service role.

## Cross-links
- Nav and footer link to Longevity News; About links to both sister sites.
- `phase_discoveries.longevity_article_id` adds an "Also on Longevity News" badge and links to `LongevityNews/index.html#article-{id}`.
- Suggested reverse link on Longevity News: add `<a class="sister" href="https://richiebuchanan.github.io/PhaseTransition/" target="_blank" rel="noopener">Phase Transition ↗</a>` to its nav.

## Social sharing

`build.py` adds Open Graph and Twitter card tags to every public page. Upload `og-image.png` (1200×630) to the repo root next to the HTML files so link previews on LinkedIn, Facebook and X show the card.

## December 2026 redesign (phase 1)

- **Today is the front door.** `index.html` picks the day's five biggest entries from `phase_updates` (highest `importance` first, at most two per big question) and pulls the headline and "why it matters" from the linked row. Nothing new is written to the database.
- **One evidence badge everywhere.** `reality_tier` is unchanged in the database. Readers see five steps: 5 = Claim, 4 = Company says, 3 = Early, 2 = Solid, 1 = Confirmed.
- **One color per big question:** blue = speed, green = upside, teal = discovery, red-orange = risk, gold = money, purple = retro.
- **Menu in five places:** Today, Big questions, Explore, The Record, New here?
- "Since your last visit" uses the reader's own browser storage. Nothing is sent anywhere.

## Installable app (Home Screen)

The site can be added to a phone's Home Screen and opens like an app, with no app store.

- `manifest.webmanifest`: app name, colors and icons (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` for iPhone).
- `sw.js`: service worker. Pages and Supabase data are fetched from the network first; the last copy is kept so the app still opens offline. It never touches `admin.html` and sends nothing anywhere. Bump `VERSION` in `sw.js` when you want installed copies to drop old saved pages.
- Every public page's `<head>` links the manifest and icons and registers `sw.js`.
- `index.html` shows an "Put Phase Transition on your Home Screen" card below the Daily Five on phones only (not on desktop, and not once installed). "Show me how" opens step-by-step instructions (Share → Add to Home Screen → Add on iPhone; the browser's own Install prompt on Android). "Not now" hides the card for 30 days in that browser; a small link stays in the "New here?" box.
- **If you rebuild pages with `src/build.py`**, copy these head tags and the index card into the source too, or the next build will drop them.

## January 2027: Robots section and Share buttons

- **Robots page** (`robots.html`, in the Explore menu). Reads `phase_robot_tracker` (new table, public read), signals whose `topic_tags` include `robots`, robot entries in `phase_timeline`, and the `robots` question in `phase_state_of_frontier`. Robot signals still live in their own track (upside, risk, bubble or acceleration) and also show here.
- **Share button** on every expandable article (signals on every page, discoveries, The Record, podcasts). On phones it opens the phone's share sheet (Messages, Mail and so on); on computers it shows Email, Text message and Copy link. The link is the page address plus `#signal-ID` (or `#discovery-ID`, `#record-ID`, `#episode-ID`), and the page opens scrolled to that article, already expanded.
- `sw.js` VERSION bumped to `pt-v2` so installed copies pick up the new pages.
