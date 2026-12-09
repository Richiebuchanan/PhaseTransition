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
| `index.html` | Start here (welcome page; old `#discovery-…` links redirect to the feed) |
| `whatsnew.html` | What's New (daily log of additions, updates and corrections, from `phase_updates`) |
| `discoveries.html` | Discovery Feed |
| `baseline.html` | State of the Frontier (versioned summary) |
| `curve.html` | The Curve (forecast tracker, METR time horizons, acceleration signals) |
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
