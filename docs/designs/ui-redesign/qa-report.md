---
agent-notes: { ctx: "Issue F QA report: reviewers, route matrix, findings, resolutions, intentional test updates", deps: ["docs/designs/ui-redesign/design.md"], state: active, last: "sato@2026-12-20" }
---

# Issue F — QA Report

Scope: post-wave QA for the "Bug-Hunter's Workbench" redesign (issues A–E merged on `main` at
`50edfeb`). Branch `design/f-qa`; fixes delivered in `acbd957`, `64b876a`, `8cb4910`.

## Reviewers

| Reviewer | Fresh context | Model / provider | Thread | Reviewed commits | Verdict |
|----------|---------------|------------------|--------|------------------|---------|
| Antigravity visual critique | local provider | `antigravity` / `gemini-4-hydrogen` | local env `d97cf21d` | `8e01ce6` | FIX REQUIRED → re-checked after `acbd957` |
| VM1 visual QA | fresh VM thread | VM subagent | `t3-thread://v2/f5bcc77e-4cf4-4f3e-84e9-948569315078/mcp:7a76cff2-735b-42df-8be0-050dfbd33963` | `acbd957`, fixes in `64b876a` + `8cb4910` | FIX REQUIRED → verified |
| VM2 layout + responsive QA | fresh VM thread | VM subagent | `t3-thread://v2/44a53f23-45e6-4686-a01b-b88d05703522/mcp:86004e8b-4e33-45fb-9687-755751c0aa8b` | `acbd957` | 0 Critical, 4 Important, 2 Minor → fixed in `64b876a` |
| VM3 UX + functional + a11y QA | fresh VM thread (retry launched on VM1 env after VM3 stall) | VM subagent | `t3-thread://v2/f5bcc77e-4cf4-4f3e-84e9-948569315078/mcp:7476325a-18e0-4b3a-9b05-158b42ea7e6e` | `64b876a` | 0 Critical, 2 Important, 5 Minor → fixed in `8cb4910` |

Local Antigravity critique ran successfully. The three VM reviews ran in parallel fresh-context
threads on separate machines; all threads are settled after collection.

## Automated gate

| Check | Result |
|-------|--------|
| `npm run lint` | 0 errors, 61 pre-existing warnings |
| `npm test` | 63 files / 557 tests passed (0 skipped) |
| `npm run build` | success (self-hosted fonts, no network) |
| `scripts/design-audit.sh` | DESIGN AUDIT PASSED — no gradient wordmark, no `text-[9px]`/`text-[10px]`, no dead tokens, no bare `outline-none`, no legacy zinc/`#13151a` backgrounds; emoji inventory `(none)` |

Audit allowlists (`LEGACY_ALLOWLIST`, `OUTLINE_EXEMPT`) remain intentionally empty. `lib/funnyCopy.ts`
emojis are joke/roast copy (exempt per §9); `Bugsy.tsx` is an SVG mascot.

## Route × viewport matrix

Smoke-tested on the local dev server (port 3100) with headless Chrome at `375`, `768`, `1280`
widths; states covered inline (loading, empty, error where present). Screenshots archived in
`/tmp/opencode/qa-shots4/` and final-pass `/tmp/opencode/qa-shots5/`.

| Route | 375 | 768 | 1280 | States / notes |
|-------|-----|-----|------|----------------|
| `/` | pass | pass | pass | default |
| `/learn` | pass | pass | pass | default, loading; nested `main`/`h1` fixed |
| `/lessons` | pass | pass | pass | default |
| `/lessons/[id]` | pass | pass | pass | default, loading |
| `/practice` | pass | pass | pass | default; route kept distinct from `/problems` |
| `/problems` | pass | pass | pass | default, filter empty state |
| `/problems/[id]` | pass | pass | pass | `PageShell bleed` full-bleed split; viewport math removed |
| `/quiz` | pass | pass | pass | default, unsupported-language unavailable state |
| `/playground` | pass | pass | pass | default, editor height |
| `/battle` | pass | pass | pass | lobby create + join forms, join error inline `role="alert"` |
| `/battle/[room_code]` | pass | pass | pass | loading; immersive `min-h-dvh` + "Back to lobby" |
| `/leaderboard` | pass | pass | pass | default |
| `/settings` | pass | pass | pass | default, saved toast uses `success` token |
| `/login` | pass | pass | pass | immersive `min-h-dvh`, guest CTA wraps cleanly |
| `/onboarding` | pass | pass | pass | immersive, roving-tabindex radiogroups |
| `/error` | pass | pass | pass | default |
| `/not-found` | pass | pass | pass | default |

Immersive routes (`/login`, `/onboarding`, `/battle/<room>`) omit the bottom nav and render
their own exit link.

## Findings and resolutions

No Critical findings survived round 1. All Important findings are resolved; open Critical = 0,
open Important = 0 at merge. Minor findings are resolved except one explicitly deferred.

### Round 1 (`8e01ce6` / `acbd957`)

| Sev | Reviewer | Finding | Resolution |
|-----|----------|---------|------------|
| Critical/Important (visual) | Antigravity | Visual critique verdict FIX REQUIRED on `8e01ce6` (contrast, spacing, hierarchy and copy issues on redesigned pages) | Fixed in `acbd957`; re-checked |
| Important | VM1 visual | Title Case labels and uppercase micro-copy in login/settings/battle/problems | Sentence-case labels applied in `64b876a` |
| Important | VM1 visual | Meta joins using `→` / `·` in LiveExampleCard, ResumeLearningBanner, quiz, playground, leaderboard, settings | Removed per §6.10 in `64b876a` + `8cb4910` |
| Important | VM1 visual | `text-faint` used on 11px labels failed 4.5:1 | Switched to `text-muted` (`64b876a`) |
| Important | VM1 visual | InteractiveCompiler mono alias and copy inconsistent with Playground | Aligned alias/copy; "Interactive compiler ({label})" (`64b876a` + `8cb4910`) |
| Important | VM2 responsive | Primary touch targets under 44px on mobile (Navbar, LanguageSwitcher, Wordmark) | `min-h-11` applied across breakpoints (`64b876a`) |
| Important | VM2 responsive | CommandPalette nested inside `hidden lg:flex` container, inaccessible at mobile widths | Mounted outside hidden nav; focus trap, scroll lock, trigger restore (`64b876a`) |
| Important | VM2 responsive | MobileBottomNav "More" sheet lacked close target and scroll lock | Close control + scroll lock added (`64b876a`) |
| Important | VM2 responsive | LibrarySidebar mobile drawer lacked modal semantics, backdrop/Escape, focus trap, scroll lock | `role="dialog"`, backdrop/Escape, focus trap, scroll lock (`64b876a`) |
| Important | VM2 responsive | Onboarding page lacked exit header and min-height | Exit header + `min-h-dvh` (`64b876a`) |
| Important | VM2 responsive | `/learn` rendered nested `main`/`h1`; playground not wrapped in PageShell | Fixed (`64b876a`) |
| Important | VM2 responsive | Settings saved toast used raw accent; guest toast copy | Semantic `success` token, copy fixed (`64b876a`) |
| Important | VM2 responsive | Battle join error lacked inline `role="alert"` and danger border | Fixed (`64b876a`) |
| Minor | VM2 responsive | Login guest CTA wrapped awkwardly | Copy/width fixed; "Continue as localhost guest" (`64b876a` + `8cb4910`) |
| Minor | VM2 responsive | Login missing `min-h-dvh` | Fixed (`64b876a`) |
| Minor | Antigravity | Navbar language selector positioning | **Deferred** (polish only; no usability impact) |

### Round 2 (`64b876a` / `8cb4910`)

| Sev | Reviewer | Finding | Resolution |
|-----|----------|---------|------------|
| Critical | VM2 / VM3 | None | — |
| Important | VM2 | Touch targets / palette modal / More sheet / Learn drawer (retested after `acbd957`) | All re-verified fixed in `64b876a` |
| Important | VM3 a11y | Onboarding option radiogroups not keyboard-operable | Roving tabindex + Arrow/Home/End selection, regression test added (`8cb4910`) |
| Important | VM3 layout | `/problems/[id]` custom shell/viewport math conflicted with workspace split | Wrapped in `PageShell variant="wide" fill fixed bleed`; removed manual `min-h-[60dvh]` math (`8cb4910`) |
| Minor | VM3 UX | Settings nav used Home icon | Dedicated `Settings` icon in `lib/navigation.ts` + `MobileBottomNav` (`8cb4910`) |
| Minor | VM3 UX | Battle room exit/rematch copy ("Back to lobby / Rematch") | Copy aligned (`8cb4910`) |
| Minor | VM3 UX | Learn loading label "Loading..." | "Loading lesson…" (`8cb4910`) |
| Minor | VM3 UX | Battle lobby room-code input tracking too wide at 375 | `text-xl tracking-[0.2em]`, `text-muted` placeholder (`8cb4910`) |
| Minor | VM3 polish | Stale `hyper-violet` agent-notes in untouched files | Updated to graphite theme (`8cb4910`) |
| Minor | VM3 UX | Milestone celebration copy | "Keep being awesome" (`8cb4910`) |

## Intentionally updated tests

No test was deleted or skipped. The following assertions were intentionally updated to match
the redesign (all listed in the issue/PR trail):

| Test file | Change |
|-----------|--------|
| `__tests__/layout.test.tsx` | mocks `next/font/local` (`--font-bricolage`, `--font-plex`, `--font-jetbrains`) instead of `next/font/google` |
| `__tests__/multi-language-switching.test.tsx` | expects token-based active state instead of `bg-pink-600` |
| `__tests__/settings.test.tsx` | expects semantic success token + `role="status"` toast; updated per round-2 copy |
| `__tests__/problems.ui.test.tsx` | expects semantic success/failure classes + icon/text instead of neon shadows |
| `__tests__/playground.ui.test.tsx` | queries separate **Run** and **Roast me** buttons |
| `__tests__/problemsDashboard.test.tsx` | updated dashboard copy assertions |
| `__tests__/useBattle.test.tsx` | updated join-error copy/alert assertions |
| `__tests__/learn.test.tsx` | level nav selectors updated to `/Previous level/i` and `/Next level/i` |
| `__tests__/onboarding.test.tsx` | added roving-tabindex radiogroup keyboard regression test |
| `__tests__/interactiveCompilerAi.ui.test.tsx` | updated compiler copy/label assertions |
| `__tests__/login.test.tsx` | updated guest CTA label assertion |

`__tests__/lessons*`, `lessonExplanationPage`, and `languageRouting` pass unchanged; `/lessons`
and `/lessons/[id]` routes remain intact.

## Sign-off

- Fresh-context reviews: 3 VM threads + Antigravity local visual critique completed.
- Critical: 0 open. Important: 0 open. Minor: 1 deferred (`Navbar` language control position).
- `npm run lint`, `npm test`, `npm run build`, and `scripts/design-audit.sh` all pass on `8cb4910`.
- Ready to merge Issue F (#13) to `main`.
