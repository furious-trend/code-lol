---
agent-notes: { ctx: "EGM design spec: Bug-Hunter's Workbench UI redesign", deps: ["docs/designs/ui-redesign/brief.md", "docs/designs/ui-redesign/critiques.md"], state: reviewed, last: "sato@2026-12-20" }
---

# Design — "Bug-Hunter's Workbench" Redesign

Status: reviewed (EGM round 1 — see [`review-egm.md`](./review-egm.md)).
Input: [`brief.md`](./brief.md), [`critiques.md`](./critiques.md) (9 fresh-context VM critiques).

## 1. Direction

**One deliberate identity: the bug-hunter's workbench.** CodeLOL is a dark graphite desk where
bugs get hunted and roasts get served. The interface should feel like a tool built by someone
with a point of view — not a template:

- **One ink-and-signal palette.** Graphite surfaces, warm off-white ink, **one electric-violet
  accent** for brand/primary/active. Green, amber, and rose appear only when they *mean* something
  (pass, warning/streak, fail). No per-card rainbow; card identity comes from icon + copy.
- **Type carries the personality.** A characterful display face for headings/wordmark
  (Bricolage Grotesque), a quiet humanist sans for UI/body (IBM Plex Sans), and JetBrains Mono
  only for code, keyboard hints, and numeric data. No gradient-clipped text anywhere.
- **Bugsy is the recurring hero**, not decoration: hero cameo, onboarding guide, empty/error
  states, celebration. The roast-card treatment (amber edge, offset shadow, slight rotation) is
  the signature surface for personality moments.
- **One shell, one rhythm.** Every route renders inside `PageShell` with `PageHeader`; widths,
  gutters, and vertical rhythm come from three shell variants — never per-page `p-8 pt-24`.
- **Truthful and plain.** Real numbers from data, language-correct quiz, human error copy with a
  recovery action, sentence-case labels, one verb per action. Emoji stay inside humorous copy
  (jokes, roasts, Bugsy quips) and are removed from structural chrome.

## 2. Design tokens (`codelol/app/globals.css`)

Replace the current dead/mislabeled token block with a single Tailwind 4 `@theme` source of
truth. All colors are exposed as utilities (`bg-surface`, `text-muted`, `border-line`,
`text-accent`, …). Components must not add raw hex or `zinc-*`/`violet-*` palette utilities.

### 2.1 Color

| Token | Value | Role | Contrast on `--background` |
|-------|-------|------|----------------------------|
| `--color-background` | `#0c0d10` | App canvas | — |
| `--color-surface` | `#13151a` | Cards / panels | — |
| `--color-surface-raised` | `#1b1f27` | Popovers, active tiles, hover | — |
| `--color-line` | `#262b36` | Borders / dividers | — |
| `--color-line-strong` | `#37404f` | Hover borders, focused inputs | — |
| `--color-foreground` | `#f2f4f8` | Primary ink | 17.7:1 bg / 16.6 surface / 15.0 raised |
| `--color-muted` | `#9aa1b2` | Secondary ink / labels | 7.5:1 bg / 7.1 surface / 6.4 raised |
| `--color-faint` | `#8b93a6` | Placeholders / disabled (≥12px only) | 6.3:1 bg / 5.9 surface / 5.4 raised |
| `--color-accent` | `#a855f7` | Accent **fills** (primary CTA), brand marks, active indicator | fill only: `#0c0d10` ink on it = 4.9:1 |
| `--color-accent-strong` | `#c084fc` | Accent **text**/links/icons and focus ring | 7.4:1 bg / 6.9 surface / 6.3 raised |
| `--color-accent-ink` | `#0c0d10` | Text/icon on accent fills | 4.9:1 on `#a855f7` |
| `--color-accent-soft` | `rgba(168,85,247,0.14)` | Tinted active/selected backgrounds | — |
| `--color-success` | `#34d399` | Correct / passed | 10.1:1 bg / 9.5 surface / 8.6 raised |
| `--color-warning` | `#fbbf24` | Streak / warning | 11.6:1 bg / 10.9 surface / 9.9 raised |
| `--color-danger` | `#fb7185` | Wrong / failed / destructive | 7.2:1 bg / 6.8 surface / 6.1 raised |

Contrast rules:
- On `background`, `surface`, and `surface-raised`, body/muted/link text uses the ratios above.
  **Never use `#a855f7` (`accent`) for text on `surface-raised`** (4.2:1 < 4.5) — use
  `accent-strong` (6.3:1). `accent` is a fill/indicator token only.
- Focus ring uses `accent-strong` (≥6:1 on every surface) with 2px offset, so it stays visible
  around an accent-filled primary button; do not use `outline-accent`.
- Accent is used for **one primary action per view**, active nav indicator, focus ring, and brand
  mark — never as decoration on every card. Inline prose/CTA links use `accent-strong`; quiet
  inline UI links may use `foreground` with underline.
- Status colors appear only alongside semantic meaning and always with a text/icon label
  (never color-only).
- Delete `--accent-hover`, `--accent-lip`, `--color-electric-lime`, `--color-hyper-violet`,
  `--terminal`, unused `.noise-grain`; keep a single optional `.workbench-grid` background
  utility (CSS radial/linear micro-grid at 3–4% opacity) if used deliberately by `PageShell`.

### 2.2 Typography

Bundle **self-hosted woff2** files under `codelol/app/fonts/` (already downloaded from Google
Fonts, OFL) and load with `next/font/local` (no build-time network fetch). Commit the three
variable font files plus their OFL license texts (`OFL-BricolageGrotesque.txt`,
`OFL-IBMPlexSans.txt`, `OFL-JetBrainsMono.txt`):
- **Display**: `bricolage-grotesque.woff2` (variable 600–800) → `--font-display`
- **Body/UI**: `ibm-plex-sans.woff2` (variable 400–600) → `--font-sans`
- **Code/Data**: `jetbrains-mono.woff2` (variable 400–500) → `--font-mono`

Fallback stacks: `system-ui, -apple-system, "Segoe UI", sans-serif` for body and
`ui-monospace, SFMono-Regular, Menlo, monospace` for mono. Remove Geist imports from
`app/layout.tsx`.

Type scale (`--text-*` / utility combos in `@layer components`):

| Role | Size / line | Weight | Font | Used for |
|------|-------------|--------|------|----------|
| `display` | `clamp(2.5rem, 6vw, 4.5rem)` / 1.02, tracking `-0.02em` | 700 | display | Home hero h1 only |
| `title` | `clamp(1.75rem, 3vw, 2.5rem)` / 1.1 | 700 | display | PageHeader h1 |
| `section` | `1.25rem` / 1.3 | 600 | display | Section / card group titles |
| `body` | `0.95rem` / 1.6 | 400 | sans | Paragraphs, measure ≤ 70ch |
| `small` | `0.8125rem` / 1.45 | 400 | sans | Helper text |
| `label` | `0.6875rem` (11px) / 1.2, tracking `0.06em` | 500 | mono | Data/label micro-copy, sentence-case |

Rules: no `text-[9px]` or `text-[10px]`; no `font-black`/`font-extrabold` soup (700 max for
display, 600 for section, 500 for labels); ALL-CAPS is removed except compact rank numerals
(`#1`) and keyboard hints (`ESC`); no `tracking-widest`.

### 2.3 Radius, elevation, spacing, motion

- **Radius**: `--radius-control: 10px` (buttons, inputs, chips), `--radius-card: 16px`
  (tiles/panels), `--radius-panel: 22px` (hero, feature/roast card), `rounded-full` only for
  avatars, status dots, and pill badges. Stop using `rounded-3xl` for ordinary cards.
- **Elevation**: `--shadow-card: 0 1px 0 rgba(255,255,255,0.04) inset`;
  `--shadow-pop: 0 16px 40px rgba(0,0,0,0.45)` for popovers/modals only. Delete ad-hoc
  `shadow-[0_0_35px_...]` glows; the single accent glow is allowed on the primary CTA focus/hover
  and hero accent element.
- **Spacing**: shell gutters `px-4 sm:px-6 lg:px-8`; vertical rhythm `py-6 sm:py-10`;
  section gap `space-y-8 sm:space-y-12`; card padding `p-5 sm:p-6`.
- **Motion**: duration 150–250ms, ease-out. Motion is for **user-triggered** feedback (answer
  reveal, toast enter/exit, result burst, active-nav indicator) and **one** orchestrated hero
  entrance. No infinite background animation, no per-card hover-scale, no entrance animation on
  every card. Global `@media (prefers-reduced-motion: reduce)` disables transforms/animations and
  smooth scrolling. Remove ambient orbs and animated radial gradients from battle, leaderboard,
  login, onboarding, settings.

## 3. Shared primitives (`codelol/components/ui/`)

New small primitives (with agent-notes and colocated reasoning):

- `PageShell.tsx` — `variant: "narrow" | "default" | "wide"` (max-w-2xl / 6xl / 7xl), renders
  `<div className="mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10 …">`. For full-height
  routes, accepts `fill` to use `min-h-[calc(100dvh-4rem)]` on desktop (`lg:`) and bottom-nav-safe
  padding on mobile (`pb-20 lg:pb-10`). No page computes its own `100vh - 4rem` math.
- `PageHeader.tsx` — `title`, optional `description`, optional `meta` (real state only, e.g.
  "Step 1 of 3"), optional `actions`; renders h1 at `title` role and a muted description.
  Replaces all six bespoke centered heroes (except the home hero, which uses `display`).
- `Wordmark.tsx` — flat, single-treatment logotype: "CodeLOL" in `display` weight 700,
  `text-foreground`, with the "LOL" or terminal caret in `text-accent`; optional terminal cursor
  block (`▮`-style CSS box) after it. No gradient text. Used in navbar, login, onboarding,
  footer/404.
- `Button.tsx` (or `@layer components` classes `.btn`, `.btn-primary`, `.btn-secondary`,
  `.btn-ghost`, `.btn-danger`) — 44px min height (`min-h-11`) by default for touch; compact
  `sm:min-h-10` (40px) only in dense desktop toolbars/inputs on `sm:` and up. Radius-control,
  visible `focus-visible` ring (`outline-2 outline-offset-2 outline-accent-strong`), pressed
  tactile `border-b` feel retained for primary.
- `Card.tsx` / `.card` / `.card-interactive` — surface + line border + radius-card; interactive
  hover changes border to `line-strong` and surface to `surface-raised` (same for every card);
  no per-card accent hue, no scale.
- `EmptyState.tsx` — optional Bugsy/icon, title, one-sentence guidance, optional action.
- `Spinner.tsx` — single token-colored loading indicator with `role="status"` and label.
- Global `.focus-ring` utility: `outline-none focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-accent-strong` (or ring equivalent);
  applied to every interactive element. Remove bare `outline-none` without replacement.
- `layout.tsx` `body` uses token utilities (`bg-background text-foreground`), not hardcoded
  `bg-[#0c0d10]`/`text-[#f4f4f6]`. Bottom-nav clearance is owned in **one** place:
  `layout.tsx` `<main>` carries mobile bottom clearance
  (`pb-[calc(env(safe-area-inset-bottom)+4rem)] lg:pb-0`); `PageShell` does not add bottom-nav
  padding on mobile — `PageShell fill` only sets `min-h-[calc(100dvh-4rem)]` (desktop) and its
  own `py-*` rhythm. Immersive routes that hide both navbar and bottom nav get `min-h-dvh`.

Existing components keep their APIs where possible; primitives wrap/replace classes so test
selectors and text queries keep working unless an issue explicitly changes copy.

## 4. Navigation & information architecture

Single source of truth: `codelol/lib/navigation.ts` exporting:

```ts
export const NAV_ITEMS = [
  { href: "/", label: "Home", icon: "Home" },
  { href: "/learn", label: "Learn", icon: "BookOpen" },
  { href: "/problems", label: "Problems", icon: "SquareCode" },
  { href: "/battle", label: "Battle", icon: "Swords" },
  { href: "/leaderboard", label: "Leaderboard", icon: "Trophy" },
  { href: "/playground", label: "Playground", icon: "Terminal" },
] as const;
```

- **Desktop navbar** (`Navbar.tsx` / `NavbarClientLinks.tsx`): flat `Wordmark` + 6 links from
  `NAV_ITEMS` at `lg:` (never `overflow-x-clip`); right side: language switcher, command palette
  button, streak/progress chip, settings icon button (`aria-label="Settings"`), login/logout.
  At `md`–`lg` show icons or a menu; no clipped/overlapping row. Active link gets
  `aria-current="page"` and accent underline (motion via layoutId kept), inactive links are muted.
- **Mobile bottom nav** (`MobileBottomNav.tsx`): five slots — Home, Learn, Problems, Battle,
  **More**. "More" opens an accessible sheet (`role="dialog"`, focus trap/close, ESC/backdrop)
  listing Playground, Leaderboard, Practice (if kept), Quiz, Settings, and account action. This
  guarantees every destination is reachable on phones with 56px targets and safe-area inset.
  Active route receives `aria-current="page"`.
- **Label consistency**: one label per destination everywhere — "Leaderboard" (never "Ranks" or
  "Arena Leaderboard"), "Problems", "Battle", "Learn", "Playground".
- **Route reality (verified in repo) and rules**:
  - `/learn` (Learn workspace, `LearnPageClient`/`LearnPagePythonClient`), `/lessons` and
    `/lessons/[id]` (interactive library index + full lesson-explanation page with roasts/GIFs,
    covered by `lessonExplanationPage.test.tsx` / `languageRouting.test.tsx`), and `/practice`
    (`ProblemsDashboardClient` with Supabase-prefetched completed problems + learned topics) are
    **distinct, working surfaces**. Do **not** redirect `/practice`, `/lessons`, or
    `/lessons/[id]`, and do not drop their server-fetched data or direct test imports. Restyle
    them in place inside `PageShell`.
  - `/problems` (`PracticeArenaClient`, the DSA/SQL problem arena) and `/practice`
    (`ProblemsDashboardClient`) are different components with overlapping names. Keep both,
    give each a clear label — **"Problems"** for `/problems` and **"Practice"** (or "Practice
    from Learn") for `/practice` — add a visible tab/switcher between the two modes on both
    pages, and cross-link Practice from Learn. No `mode` query parameter or redirect is needed.
  - Make `/quiz` reachable from Learn and Playground (and the More sheet) instead of orphaned;
    add a link to the `/lessons` library from Learn.
  - One global `LanguageSwitcher` in the navbar; page-level selectors only when contextual
    (e.g. Problems filter) and synced with the global language.
- **Immersive routes** (`/login`, `/onboarding`, `/battle/[room_code]`): a single helper
  `isImmersiveRoute(pathname)` in `lib/navigation.ts` (exact `/login`, `/onboarding`; prefix
  `/battle/` for room codes only, not `/battle` lobby) is used by `ConditionalLayout` **and**
  `MobileBottomNav` to hide the global navbar and bottom nav (background/joke hidden the same
  way). Each immersive page provides its own guaranteed exit link ("Back to home" on
  login/onboarding, "Back to lobby" on battle room) and gets `min-h-dvh`. A unit test covers
  `isImmersiveRoute`. All other routes render inside the shell with correct 64px/56px offsets
  via `PageShell` and the `layout.tsx` main clearance.

## 5. Page-by-page specification

### 5.1 Home (`app/page.tsx`, `HomeHeroClient`, `HomeProgressHub`, `DailyJokeCard`)
- Hero (inside `PageShell default`): Bugsy cameo + `display` h1 ("Learn to code. Get roasted."),
  one primary CTA **"Start learning"** (or "Continue learning" when progress exists) + secondary
  **"Browse problems"**. Remove the third equal CTA and duplicated stat pills from the hero.
- A single compact stats/progress strip from real data (streak, lessons done, problems solved —
  only real values; no "700+").
- "Where to next?" grid uses **≤6 tiles** with identical anatomy: icon, sentence-case title,
  one-line description; no per-card hue; one emphasized tile ("Learn") via size/border, not a new
  color. Ensure spans are explicit at every breakpoint (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`).
- Daily joke + progress hub sit in a quiet side/secondary band (not competing navigation tiles);
  `DailyJokeCard` icon buttons get `aria-label` and `aria-live` copy confirmation, focus ring.

### 5.2 Learn / Library (`app/learn`, `components/library/**`)
- Single Learn workspace inside `PageShell wide`: sidebar + reading column (`max-w-4xl` measure
  preserved). Fix double sticky bars: `LibraryHeader` becomes a non-sticky section header inside
  the shell (navbar is the only global sticky bar), or sticky at `top-16` only if sidebar layout
  requires; never two stacked full bars.
- Sidebar sticky height uses `calc(100dvh - 4rem)` with `top-16` and hidden on mobile behind
  the existing collapsible toggle; mobile tab bar (prompt/code/output) retained.
- Replace language emoji in `LibraryHeader`/`LibrarySidebar` with lucide icons/monograms; labels
  sentence-case; link to Quiz from the Learn header; keep language switcher synced.

### 5.3 Problems & Practice (`ProblemsDashboardClient`, `PracticeArenaClient`, problem detail)
- Keep two distinct modes with one shared switcher: `/problems` = **Problems** (DSA/SQL arena,
  `PracticeArenaClient`), `/practice` = **Practice** (`ProblemsDashboardClient`, prefetched
  completed/learned data, no redirect). Put the same two-item tab switcher at the top of both
  pages so users understand the relationship.
- Real counts per language from the actual data (`ARENA_PROBLEMS` / bank `counts`), never "700+".
- Map filters to `EmptyState` with a "Clear filters" action for both modes.
- Problem detail: replace gradient/outline-none leftovers, emoji status chrome; keep the
  prompt/code/output mobile tabs; ensure failed/success state has icon + text + `aria-live`.
  Intentionally update the two assertions in `problems.ui.test.tsx:126,145` that expect the old
  neon shadow utilities to assert the new semantic status classes instead.
- "Finish Module by Reading" CTA links to `/learn?lang=…&topic=…` (real lesson link), not back
  to the solved problem.
- Focus-visible rings on all controls; remove `outline-none` without replacement.

### 5.4 Quiz (`app/quiz/page.tsx`)
- **Banks are explicit**: `javascript: quizzes`, `c: cQuizzes`, `cpp: cppQuizzes`,
  `java: javaQuizzes`. For languages with no bank (`python`, `typescript`, `rust`, `sql`) show an
  honest unavailable state ("No quiz bank for {language} yet") with an action to open the
  JavaScript quiz or go to Learn — never silently show another language's bank. Remove the
  shadowing `const activeQuizzes = quizzes;` on line 126, guard `currentTopic`/`currentQuestion`,
  and derive "perfect" from `currentQuiz.length` (not `score === 5`). Acceptance test: each of the
  8 languages renders either its own bank's topics or the explicit unavailable state; JS/C/C++/Java
  quizzes cannot crash when started. Link from Learn/Playground/More sheet.
- Restyle: `PageShell default`, `PageHeader` ("Quiz"), sentence-case tier labels with a simple
  numbered index instead of ALL-CAPS/`tracking-widest`, no per-tier colors; topic cards use
  shared `Card` hover; answer feedback shows icon + text + semantic color (not color-only) with
  `aria-live`; GIF loading/error area has `role="status"` and a retry/fallback message instead of
  "Loading GIF..." with emoji box; one verb per button ("Start quiz", "Next question",
  "Finish quiz").

### 5.5 Playground (`app/playground/page.tsx`)
- Separate actions: **Run** (execute only, Ctrl/Cmd+Enter) and **Roast me** (AI roast of current
  code/output). Button copy neutral ("Run", "Roasting…", "Running…"); remove "Submit & Roast
  (Run) 🚀🔥" conflation and hardcoded "Cooldown (2s)..." → derive/neutral copy ("Wait a
  moment…" or real seconds). Reset asks confirm or offers undo (toast "Draft cleared — Undo").
- `PageShell wide` full-height workspace; header sentence-case; status dot + text, `aria-live`
  output region already present; ensure focus rings and section styling use tokens.
  Existing tests for draft persistence and Beginner Tip placement remain valid.

### 5.6 Battle (`app/battle/page.tsx`, `app/battle/[room_code]/page.tsx`)
- Lobby: real problem counts per track from `ARENA_PROBLEMS`; label each input with
  `htmlFor`/`id`; inline validation message `role="alert"` ("Enter the 6-character lobby code");
  Join disabled until 6 chars; copy works for guests (no "make sure you are logged in").
  Track selection sets the language for every track, not only Databases.
- Room: immersive shell (chrome hidden) or `min-h-[calc(100dvh-4rem)]` with `PageShell fill`;
  no `h-screen` overflow; "Battle not found" dead end becomes `EmptyState` with "Back to lobby".
  Replace "No output produced (FAIL)" emoji chrome with label + text; keep realtime logic.

### 5.7 Leaderboard (`app/leaderboard/page.tsx`)
- `PageShell default`; remove gold/amber orb blobs and fixed-size decorations; use `PageHeader`
  ("Leaderboard" everywhere, not "Arena Leaderboard").
- Keep podium idea but with token surfaces/semantic accents; replace medal emoji with typographic
  rank numerals / lucide crowns; sentence-case labels ("Rank", "Points", "Solved"), 11px min.
- Map Supabase errors to human copy + Retry ("Rankings are taking a breather."); keep
  realtime updates; empty state has a next step ("Be the first to solve a problem").

### 5.8 Settings (`app/settings/SettingsPageClient.tsx`)
- `PageShell narrow` (or default) instead of `min-h-screen p-8 pt-24 overflow-hidden`; remove
  radial-gradient hack; unify grid breakpoints (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`).
- Unified toast dismissal for guest + signed-in writes; inline validation for empty username
  ("Pick a username to save") instead of silent no-op; map `profileError` to human copy + retry;
  inputs/selects use token focus rings; labels associated.

### 5.9 Login (`app/login/page.tsx`) & Onboarding (`app/onboarding/page.tsx`)
- Branded auth shell: `Wordmark`, "Back to home" link, token surfaces (no indigo gradient or
  glass card); vertically top-aligned on mobile (`items-start pt-10 sm:items-center`) so keyboard
  doesn't clip; OTP input no `tracking-[0.35em]`, `text-xl tracking-[0.2em] max-w-full`.
- Map auth errors to actionable copy ("We couldn't send your code. Try again in a moment.");
  provider details only to console. Wire "Didn't receive code? Resend" to the existing send
  handler or render it as disabled with helper text.
- Onboarding: immersive (global chrome hidden), Bugsy inside card flow (not clipped
  `-top-14 -left-8`), use `radio`/`aria-checked` semantics, drive language options from
  `LANGUAGE_LIST` (8 languages) and humor options from `HUMOR_LANGUAGES`; token palette only;
  step indicator "Step 1 of 3" allowed as genuine state.

### 5.10 Global chrome, errors, loading
- `error.tsx` / `not-found.tsx`: keep Bugsy + voice, add explicit recovery links ("Try again",
  "Back home"); sentence-case headings; token colors.
- Route `loading.tsx` files share one `Spinner`/skeleton pattern in tokens (remove indigo/emerald
  divergence and bare "Loading..." copy; label what is loading).
- `CommandPalette`: `PageShell`-independent token styling, identical destination labels, focus
  ring, empty state keeps actionable phrasing.
- `MobileBottomNav` + `Navbar` get `aria-current`, focus rings, 56px targets, safe-area.

## 6. Functional / content fixes checklist

Every item maps to a critique finding and an implementation issue:

1. Quiz language filter/shadowing + missing-topic guard + perfect score length (U1, L-critical).
2. Real counts on Home, Problems/Practice, Battle (U2, L).
3. "Finish Module by Reading" → lesson URL (U3).
4. Map Supabase/auth/profile errors to human copy + recovery; log details (U4, U12).
5. Accessibility pass: focus rings, aria-current/pressed/live/alert, labels+ids, non-color
   feedback, reduced motion (U5, U7, U11).
6. Onboarding uses full language + humor config (U6).
7. Battle validation 6 chars, labels, guest-neutral error copy, track→language (U7, U13).
8. Playground Run vs Roast split, neutral status, reset confirm/undo (U8).
9. Practice empty state + clear filters; truthful activity visual (relabel as streak days or
   derive real dates if data exists) (U9).
10. Copy pass: one verb per action, sentence-case, remove `→`/`·` meta joins, remove emoji from
    chrome/status (U10, U14).
11. Settings toast dismiss + inline username validation (U11).
12. Login resend wiring/state + error copy (U12).

## 7. Accessibility standard

- Every interactive element: visible `focus-visible` ring (`outline-2 outline-offset-2
  outline-accent-strong`, ≥6:1 on all surfaces). Hover/focus styles never remove outlines
  without a replacement.
- Active navigation: `aria-current="page"` on desktop, mobile, breadcrumbs.
- Toggles/tabs/choice cards: `aria-pressed` or radio roles; quiz correct/wrong announced with
  `aria-live` and icon+text.
- Icon-only buttons: `aria-label`; decorative icons `aria-hidden="true"`.
- Form errors: `role="alert"` + associated `aria-describedby`; inputs labeled with `htmlFor`/`id`.
- Contrast: body/muted/link text ≥4.5:1 on its actual surface (see §2.1; `accent`/`#a855f7` is
  never used for text on `surface-raised`); no text below 11px.
- `prefers-reduced-motion: reduce` disables animation/transitions/transforms globally; add
  `forced-colors`-safe focus outline fallback (`outline-color: CanvasText` under forced colors)
  and respect `prefers-contrast: more` by promoting muted ink to foreground.
- Touch targets ≥44px (`min-h-11`) on touch/coarse pointers; compact 40px controls only on
  `sm:`+ fine-pointer toolbars; mobile nav items 56px. The mobile "More" sheet traps focus, closes
  on ESC/backdrop, and returns focus to the trigger on close.
- Light mode is explicitly out of scope for this pass.

## 8. Implementation plan (issues)

Waves, each issue on its own branch → VM thread → pre-commit (lint + tests) → PR → EGM review →
merge to `main`. File ownership avoids cross-branch overlap within a wave.

| Issue | Scope | Files (primary) | Wave / deps |
|-------|-------|-----------------|-------------|
| A | **Design foundation**: tokens/@theme, self-hosted fonts + OFL, global utilities (focus-ring, reduced-motion, button/card classes), `PageShell`, `PageHeader`, `Wordmark`, `Button`/`Card`/`EmptyState`/`Spinner`, remove dead CSS/tokens, drop Geist, update `layout.test.tsx` font mock, token `body`/`main` clearance | `app/globals.css`, `app/layout.tsx`, `app/fonts/*` (+ OFL text), `components/ui/*`, `__tests__/layout.test.tsx` | 1 |
| B | **Navigation & IA**: `lib/navigation.ts` (`NAV_ITEMS`, `isImmersiveRoute` + test), Navbar/Wordmark, mobile bottom nav + More sheet, aria-current, Cross-links (Learn→Practice/lessons/Quiz, Problems↔Practice tab switcher, Quiz reachable), `ConditionalLayout` + `MobileBottomNav` immersive handling | `lib/navigation.ts`, `components/Navbar*.tsx`, `MobileBottomNav.tsx`, `ConditionalLayout.tsx`, `components/LanguageSwitcher` if needed, new `navigation` test | 2 (after A) |
| C | **Home + global chrome restyle**: home hero/bento/progress/joke, error/not-found, loading states, CommandPalette (uses `NAV_ITEMS` from B) | `app/page.tsx`, `components/HomeHeroClient.tsx`, `HomeProgressHub.tsx`, `DailyJokeCard.tsx`, `app/error.tsx`, `app/not-found.tsx`, `app/**/loading.tsx`, `components/CommandPalette.tsx` | 2 (after B) |
| D | **Learning surfaces restyle**: Learn/Library (single header, lucide icons, links to Practice/lessons/Quiz), Problems + Practice (real counts, empty state, switcher, dead-end link fix), Problem detail token/focus pass, Quiz bank fix + restyle, Playground Run/Roast split; update listed tests | `app/learn/**`, `components/library/**`, `app/lessons/**` (restyle only), `app/problems/**`, `app/practice/**`, `app/quiz/**`, `app/playground/page.tsx`, `__tests__/problems.ui.test.tsx`, `playground.ui.test.tsx`, new quiz language test | 2 (after A/B) |
| E | **Arena & account surfaces restyle**: Battle lobby/room, Leaderboard, Settings, Login, Onboarding, auth copy fixes; update listed tests | `app/battle/**`, `app/leaderboard/page.tsx`, `app/settings/**`, `app/login/page.tsx`, `app/onboarding/page.tsx`, `__tests__/settings.test.tsx` (+ multi-language test if owned by E), no Navbar edits | 2 (after A/B) |
| F | **Visual/layout QA + Antigravity critique + fixes**: run audit script, lint/tests/build, dev-server route smoke, 3 VM QA threads, local Antigravity visual critique; write `docs/designs/ui-redesign/qa-report.md`; file+fix issues | `scripts/design-audit.sh`, `docs/designs/ui-redesign/qa-report.md`, fixes | 3 (after C/D/E merge) |
| G | **EGM fresh review + merge**: fresh goldfish reviewer reads design/diff only; write `docs/designs/ui-redesign/review-egm.md` with findings + resolutions; merge final PR to `main` | `docs/designs/ui-redesign/review-egm.md` | 4 |

Notes:
- File sets for B, C, D, E are disjoint by construction (`Navbar*`, `LanguageSwitcher`,
  `ConditionalLayout`, `MobileBottomNav`, `lib/navigation.ts` belong only to B). C consumes
  `NAV_ITEMS` from B, so merge B before C. D and E do not touch navbar/layout/globals/ui
  primitives (unless a missing primitive requires a follow-up to A — then a small dedicated
  issue, not cross-branch edits). If any overlap appears, sequence the merge and rebase.
- `__tests__/multi-language-switching.test.tsx` belongs to issue E (LanguageSwitcher is in
  `components/`; B must not edit that test unless B owns the component).
- Every issue body includes acceptance criteria from this doc, a reminder to update
  agent-notes (`last`), keep tests green (with only the listed intentional updates), run
  `scripts/design-audit.sh` when it exists, and update SITEMAP/tests where behavior
  intentionally changes.
- `docs/designs/ui-redesign/review-egm.md` records the two goldfish reviews' blocking findings
  and how each was resolved in this revision before implementation starts.

## 9. Verification & acceptance

- `npm run lint` → 0 errors (warnings should not increase; cleanup encouraged).
- `npm test` → **all tests pass**, including the intentionally updated assertions listed below
  (replace "547+" with current count; no test may be deleted or skipped to pass).
- `npm run build` succeeds in `codelol/` with no network access for fonts (`next/font/local`
  files committed under `codelol/app/fonts/` with OFL license texts).

### Intentionally updated tests (must be listed in the relevant issue)

| Test | Old assertion | New assertion |
|------|---------------|---------------|
| `__tests__/layout.test.tsx` | mocks `next/font/google` `Geist`/`Geist_Mono` | mocks `next/font/local` variables (`--font-bricolage`, `--font-plex`, `--font-jetbrains`) |
| `__tests__/multi-language-switching.test.tsx:47` | expects `bg-pink-600` on click | expects the token-based active state (e.g. `aria-current`/accent-soft class) |
| `__tests__/settings.test.tsx:92` | expects `/emerald/` on success toast | expects semantic success token/class + `role="status"` |
| `__tests__/problems.ui.test.tsx:126,145` | expects neon shadow classes | expects new semantic success/failure classes + icon/text |
| `__tests__/playground.ui.test.tsx:102` | queries button `/Submit & Roast/i` | queries separate **Run** and **Roast me** buttons |
| `__tests__/lessons` / `lessonExplanationPage` / `languageRouting` | page imports unchanged | must keep passing unchanged (no redirect/deletion) |

### Automated audit gate

Add `scripts/design-audit.sh` (run by QA and by F/G; not part of the pre-commit hook) that
greps `codelol/app` + `codelol/components` and fails on:
- gradient wordmark `from-violet-400 via-fuchsia-400 to-cyan-400`
- `text-[9px]` or `text-[10px]`
- dead tokens `--accent-lip`, `--color-electric-lime`, `--color-hyper-violet`
- bare `outline-none` not paired with `focus-visible` (allow explicit exempt list reviewed in PR)
- legacy `bg-zinc-950` / `bg-zinc-900/90` / `bg-[#13151a]` outside the audit's allowlist (all
  owned pages migrated)
- emoji used as structural chrome (inventory printed for manual QA review; jokes/roasts exempt)

### QA matrix & artifacts

- Routes × viewports `{375, 768, 1280}` × states (default, loading, empty, error where present):
  `/`, `/learn`, `/lessons`, `/lessons/[id]`, `/practice`, `/problems`, `/problems/[id]`,
  `/quiz`, `/playground`, `/battle`, `/battle/[room_code]`, `/leaderboard`, `/settings`,
  `/login`, `/onboarding`, `/error`, `/not-found`.
- 3 VM QA threads (visual / layout+responsive / UX+functional+a11y) + Antigravity visual
  critique; findings and severity counts committed to
  `docs/designs/ui-redesign/qa-report.md`. Critical = broken flow/crash/unreadable or
  contrast <3:1; Important = obvious inconsistency/overflow/contrast <4.5:1/a11y violation;
  Minor = polish. No open Critical/Important at merge.
- If local Antigravity (`antigravity` / `gemini-4-hydrogen`) is unavailable at QA time, fallback
  to a fresh-context VM design review and record which reviewer ran.
- Fresh EGM goldfish review findings + resolution committed to
  `docs/designs/ui-redesign/review-egm.md` (no blocking findings open); every PR linked to its
  issue and merged to `main`.
