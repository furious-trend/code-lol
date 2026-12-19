---
agent-notes: { ctx: "EGM concept brief for CodeLOL UI redesign", deps: ["docs/designs/ui-redesign/critiques.md"], state: active, last: "sato@2026-12-20" }
---

# Brief — CodeLOL UI Redesign ("Bug-Hunter's Workbench")

## Problem

CodeLOL's product voice is distinctive (Bugsy, roasts, beginner error translations), but the
interface reads as a stitched-together AI/template app:

- `globals.css` declares a graphite + violet token system that **no component uses**.
- Pages hardcode Tailwind palettes (`zinc-950`, per-card rainbow accents, gradient text,
  indigo/amber/cyan orbs), so navigation between routes shows visible seams and two visual systems.
- Template tells repeat everywhere: ALL-CAPS tracked eyebrows, gradient-clipped wordmarks,
  emoji used as structural iconography, identical SaaS rounded cards, per-element motion.
- Several flows are functionally broken or misleading: quiz topic picker ignores the selected
  language, headline problem counts are fabricated ("700+" vs 13 arena entries), a "Finish Module
  by Reading" CTA links back to the solved problem, raw Supabase/SMTP errors leak, onboarding
  offers only 2 of 8 languages, settings toast never dismisses for signed-in users, battle join
  validates at 4 chars while copy says 6, quiz is unreachable from in-app navigation.
- Accessibility gaps: missing `aria-current`, missing focus-visible rings in key places, icon-only
  buttons without accessible names, color-only quiz feedback, no `prefers-reduced-motion`.

## Users & Jobs

1. **New learner** — lands on home, needs one obvious next step ("Start learning") and a reason
   to trust the app's content is real.
2. **Returning learner** — wants to resume a lesson, keep a streak, and hop into problems/playground
   without hunting through duplicated routes.
3. **Competitive player** — uses Battle and Leaderboard, needs clear states, real data, and mobile
   access to all modes.

## Goals

- One deliberate visual identity: **"Bug-Hunter's Workbench"** — a graphite workbench, one electric
  violet accent reserved for primary action/active state, semantic green/amber/rose for status only,
  a characterful display face + quiet body face, and Bugsy as the recurring hero/illustration.
- One shell: shared `PageShell` / `PageHeader` primitives, one container/rhythm model that accounts
  for the sticky navbar (64px) and mobile bottom nav (56px + safe-area).
- One navigation source of truth (`NAV_ITEMS`) used by desktop nav, mobile bottom nav + More sheet,
  and command palette; every destination reachable on every viewport; consistent labels
  ("Leaderboard" everywhere); `aria-current="page"` on active links.
- Truthful, plain-language product layer: real counts from data, language-correct quiz, mapped
  error copy with recovery actions, actionable empty states, full language/humor options in
  onboarding, consistent action verbs ("Run", "Start quiz", "Save").
- Accessibility floor: visible focus ring everywhere, 4.5:1 muted text contrast, 11px minimum
  micro-labels, labeled controls, `aria-live` for results/copy feedback, reduced-motion support.
- Every change starts with an issue; implementation passes lint + tests (pre-commit hook) and is
  reviewed through EGM before merging to `main`.

## Non-goals

- No framework, routing model, data-layer, or Supabase schema rewrites.
- No new feature surfaces (no new game modes, AI features, or content).
- No file-system/code-runner changes; execution behavior stays identical.
- No visual regression test framework introduction; QA is manual/scripted checks + test suite.
- Not removing humor/emoji from copy entirely — emoji stays allowed in expressive copy (roasts,
  joke cards), removed from structural chrome and navigation.

## Constraints

- Next.js 16.2 / React 19.2 / Tailwind CSS 4 / framer-motion / lucide-react. Existing tests
  (61 files, 547 tests) must remain green; update a test only when intended behavior changes.
- `next/font` usage must build offline if Google fetch fails (fall back to local/system stack).
- Existing routes must keep working; `/lessons` and `/learn` both remain reachable during
  transition (redirect or alias) and `/quiz` becomes reachable from Learn/Playground.
- One accent hue only (violet) for brand/primary/active; color for meaning only elsewhere.

## Success signals

- `npm run lint` 0 errors; `npm test` 547+ passing.
- `grep` shows no dead token definitions, no `from-violet-400 via-fuchsia-400 to-cyan-400`
  wordmark, no per-card rainbow accents in the home grid, no `rounded-2xl`-only card soup.
- 3 fresh-context QA reviews (visual, layout, UX/functional) report all Critical resolved.
- Antigravity (Gemini 4 Hydrogen) visual critique yields no unresolved Critical/Important visual
  findings.
- Fresh EGM goldfish review of `design.md` finds no blocking gaps before implementation.
