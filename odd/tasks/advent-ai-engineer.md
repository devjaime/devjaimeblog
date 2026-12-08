# Feature: advent-ai-engineer

## Objective
Prepare the "De 0 a AI Engineer" advent series (24 days) as reviewable drafts, plus an eye-catching, accessible advent calendar page in the blog.

## Problem / why
The author wants a technical advent series with a striking landing. The blog has no series concept and does not filter `draft: true` posts (they would show in the index, home and sitemap), so series drafts must stay unroutable until approved.

## Scope (authorized)
- Calendar page at `/adviento-ai-engineer`, `noindex`, excluded from sitemap, not in nav.
- Editorial data in `src/data/adventAiEngineer.ts` (no dates).
- Drafts outside `src/pages/` in `drafts/de-0-a-ai-engineer/`.
- Defensive improvement: exclude `draft: true` articles from `loadArticles` listings.
- No push, deploy, scheduling or publishing.

## Constraints
- Branch `feat/advent-ai-engineer` in worktree from `origin/main` (9874670). User's main checkout untouched.
- TDD: project has no test runner (only `astro check` + `astro build`). Strict TDD cannot be applied without inventing a runner; functional checks = `npm run check`, `npm run build`, browser visual check.

## Tasks
- [x] T1 Editorial data file (inline)
- [x] T2 Calendar page + draft filter + sitemap exclusion (delegated writer; parent fixed glow overflow, h2 contrast, scrollbar, 4 TS errors)
- [x] T3 Drafts: editorial proposal, Day 1, series intro, glossary, continuation guide (inline)
- [x] T4 Checks: astro check, build, visual verification in browser
- [x] T5 Commits on feature branch: 9514b1e (page, data, filters) + this docs commit. Not pushed.

- [x] T6 Per-day case + verified official sources, Day 1 solved example credited to devjaime_ai (labelled as AI-made design, not executed)
- [x] T7 Email signup via Netlify Forms (consent checkbox, honeypot, prerendered page) + challenge completion tracking + client-side PNG diploma unlocked at 24/24

## Acceptance criteria
- Page renders 24 doors grouped by 4 phases, keyboard accessible, respects reduced motion, no claim that days are published.
- No draft article is routable or listed.
- `npm run check` and `npm run build` pass (or failures reported honestly).

## Progress / evidence
- T1 done.
- Builds hang inside ~/Documents (iCloud Drive file provider). Checks run on a copy outside iCloud (`git archive origin/main` + changed files):
  - `astro check`: 0 errors, 0 warnings, 14 hints.
  - `astro build`: 394 pages, OK.
  - `dist/adviento-ai-engineer/index.html` has `noindex, nofollow`; sitemap has 0 matches.
  - Existing posts with `draft: true`: 0.
- Browser: door flip, dialog, Esc and persistence verified at 777px width. Not verified: prefers-reduced-motion, mobile 375px, light theme.
- T6/T7: 21 extra source URLs fetched 2026-12-06 (all OK; docs.claude.com redirects to platform.claude.com, x.ai redirects to grok.com). `astro check` 0 errors; build OK; built HTML has `data-netlify="true"`, honeypot and form-name; noindex kept; sitemap 0 matches. Browser: day 1 dialog shows case, 2 sources, solved example; 24/24 completion enables download and draws diploma with name/date; subscribe shows error locally (expected: Netlify Forms only works when deployed).
- Pending user decisions: Netlify Forms plan limits and notification email; confirm "devjaime_ai" identity wording.

## Follow-up (branch feat/advent-nav, after #38 merged as eee4c9d)
- [x] T8 Nav link "Adviento IA" / "AI Advent" (same route in both locales, like `cv`); header links nowrap and mobile breakpoint 760→900px so nine links fit. Verified at 777 (hamburger), 920 and 1280 (one line, no horizontal scroll).
- [x] T9 Blog post 2026-12-06-calendario-adviento-de-0-a-ai-engineer with a 38 s captioned demo video (Playwright recording of the real page, H.264 1280×720, 2.0 MB) and poster. Build OK, check 0 errors, video loads in the post.
- Production check: /adviento-ai-engineer → 301 to trailing slash → 200 with calendar, diploma and signup.

## Follow-up (branch feat/advent-i18n)
- [x] T10 Bilingual calendar: ES `/adviento-ai-engineer`, EN `/en/advent-ai-engineer`, linked by the language switch and hreflang. Page moved to `src/components/advent/AdventCalendar.astro` with a `lang` prop; UI copy in `strings.ts`; English content overlay in `adventAiEngineer.en.ts` via `getAdventContent(lang)` (throws if a day or source translation is missing). Same Netlify form for both languages plus a hidden `lang` field. English page states the written articles will be in Spanish. Route: delegated-direct exception not taken — one writer inline, files already mapped. Checks: astro check 0 errors, build 396 pages, both URLs in sitemap, browser check of EN dialog (day 1, sources, solved example) and ES diploma unlock + switcher.
- [x] T11 Per-day "What you build for Agent Workflow Lab" (`labPiece`) and "How to solve it" (`howTo`, 3–4 steps) for all 24 days in ES and EN, replacing the generic per-phase connection line that the user found unclear. Pieces build up from `use-case.md` (day 1) to the day 24 integration. Route: delegated writer (sonnet, 4 files). Checks: lab content check RED (120 errors) → GREEN (24 days × 2 langs) re-run by parent; astro check 0 errors; build OK; browser check day 14 ES/EN (parent fixed missing list numbers from the CSS reset).

## Follow-up (branch feat/advent-drafts-2-8, 2026-12-08)
- [x] T12 Drafts for days 2–8 to match the current date (user: "actualizarlos igual a la fecha actual", kept as drafts). Route: three parallel writers (days 2–4, 5–6, 7–8; disjoint files); parent owned the data file, README and announcement post. Parent verified the flagged claims against the source pages (tokenizer ~30%, 20–50 eval tasks, no Anthropic embedding model, structured-outputs constraints and grammar compilation latency) and tightened wording in days 2–4. Days 2–8 set to `draft`; README sources and file map updated; post status line now says days 1–8 are in review. Checks: astro check 0 errors, build OK, counter "8 de 24" / "8 of 24", no draft content in dist.
- [ ] T13 Publish day 1 (user: "publica el día 1"). Route: inline. Day 1 draft moved to `src/pages/blog/2026-12-08-de-0-a-ai-engineer-dia-1-que-hace-un-ai-engineer.md` with blog frontmatter and a link back to the calendar; sources re-verified (all 200). Calendar: new `published` status and optional `articleUrl`; door 1 shows a "Publicado" badge and a link to the article (EN says the article is in Spanish); progress note counts published days. Announcement post, drafts README and guide updated.
