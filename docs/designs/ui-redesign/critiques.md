---
agent-notes: { ctx: "Synthesis of 9 fresh-context VM design critiques", deps: ["docs/designs/ui-redesign/brief.md"], state: active, last: "sato@2026-12-20" }
---

# Critique Synthesis (9 independent reviews)

Nine fresh-context critique threads ran across three VMs (3 lenses each):
**visual identity**, **layout & structure**, **UX & content**.
Every lens converged on the same diagnosis; this file consolidates them by theme.

## A. Visual identity

| # | Finding | Evidence | Fix direction |
|---|---------|----------|---------------|
| V1 | **Gradient wordmark is the canonical AI default** | `Navbar.tsx:65`, `HomeHeroClient.tsx:18` `from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text` | Flat, single-ink `Wordmark` component in display face; violet accent on one part at most; no gradient text |
| V2 | **Typography is the starter default** | `layout.tsx:9-17` only `Geist`/`Geist_Mono`; mixed weights/sizes; 10px labels | Distinct display face (Bricolage Grotesque) + IBM Plex Sans body + JetBrains Mono for code/labels; 5-step scale tokens |
| V3 | **Colour is decoration, not meaning** | `app/page.tsx:70-159` six card hues (violet/rose/cyan/sky/emerald/amber); battle/leaderboard orbs | Single violet accent + graphite ink scale; green/amber/rose only for status; per-card identity via icon/copy, not hue |
| V4 | **Tokens exist but are bypassed** | `globals.css:5-35` `--accent`/`--surface` defined; 0 `var()` uses; 36 `#a855f7`, 129 `zinc-950`; `--color-electric-lime: #a855f7` mislabeled | Make CSS vars the single source via Tailwind 4 `@theme`; delete dead/mislabeled tokens; migrate components to token utilities |
| V5 | **Every page reinvents its hero; all-caps tracked eyebrows** | Home/Problems/Battle/Leaderboard/Quiz/Login each custom hero; ~15 files `uppercase tracking-widest` | One `PageHeader` / `Hero` primitive; sentence-case labels; keep ALL-CAPS only for compact rank numerals if at all |
| V6 | **Ambient glow/orbs + scattered motion** | `battle/page.tsx:84-85`, `leaderboard/page.tsx:263-264`, login/onboarding animated radial gradient; 19 framer-motion files; per-card `whileHover`/`hover:scale-105` | Remove orbs & infinite background animation; motion only for user-triggered feedback and one hero reveal; respect `prefers-reduced-motion` |
| V7 | **Three icon languages** | 37 emoji (`LibraryHeader.tsx:10-17`, quiz, leaderboard 🏆/🌐/⚔️), lucide icons, Bugsy | lucide for all UI/chrome; Bugsy only illustration; emoji only inside expressive copy (jokes/roasts) |
| V8 | **Muted text contrast + tiny labels** | `#6c7280` on `#0c0d10` ≈ 4.0:1; 9–10px uppercase mono labels (`leaderboard/page.tsx:378+`) | Muted ink ≥ `#9aa1b2` (≥4.5:1); min 11px labels; no 9px tier |
| V9 | **Radius/surface soup** | `rounded-lg/xl/2xl/3xl/full` 89/137/57/19/108; 4+ surface values | Token radius scale: controls `rounded-lg`, cards `rounded-xl`, panels/hero `rounded-2xl`; elevation tokens |
| V10 | **Bugsy + roast card is the ownable strength** | `RoastCard.tsx:35-40` amber border, offset shadow, slight rotation | Promote Bugsy to recurring hero/empty-state/onboarding; keep roast-card voice as the "system with personality" |

## B. Layout & structure

| # | Finding | Evidence | Fix direction |
|---|---------|----------|---------------|
| L1 | **Mobile hides core modes; nav labels disagree** | `NavbarClientLinks.tsx:40` links only `lg:`; `MobileBottomNav.tsx:7-13` lacks Practice/Playground; "Ranks"/"Leaderboard"/"Arena Leaderboard" | Shared `NAV_ITEMS`; bottom nav Home/Learn/Problems/Battle/More (sheet: Playground, Practice, Leaderboard, Quiz, Settings); one label "Leaderboard" |
| L2 | **Full-viewport routes collide with 64px navbar + bottom nav** | `battle/[room_code]/page.tsx:551` `h-screen`; `onboarding/page.tsx:204`; `settings/SettingsPageClient.tsx:171`; `main` `pb-16` | `PageShell` handles height/padding: `min-h-[calc(100dvh-4rem)]` desktop, bottom-nav-safe padding mobile; immersive routes (battle room, onboarding, login) hide global chrome via `ConditionalLayout` |
| L3 | **Two visual systems / background seams** | tokens `#0c0d10`/`#13151a` vs `bg-zinc-950` legacy pages; `bg-[#191c23]` | Migrate every route to tokens; remove glass/backdrop hacks; one page background |
| L4 | **Container widths & gutters drift** | home `max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10`; problems `p-4 sm:p-6 md:p-12`; settings `max-w-2xl p-8 pt-24`; leaderboard `max-w-5xl px-4 py-12` | `PageShell` variants: `narrow` (2xl), `default` (6xl), `wide` (7xl); gutters `px-4 sm:px-6 lg:px-8`, rhythm `py-6 sm:py-10` |
| L5 | **Home bento grid breaks at `sm`; duplicates destinations** | `app/page.tsx:70-164` spans sum ragged; hero CTAs + 8 tiles repeat Learn/Battle/Problems/Practice/Ranks; unequal heading sizes | Hero with one primary CTA + secondary; progress/streak panel; grid ≤6 equal-anatomy tiles, one emphasized tile; joke card as quiet side strip |
| L6 | **Duplicate/parallel learn surfaces + stacked sticky headers** | `/learn` vs `/lessons` (no inbound links); `/quiz` orphaned; `LibraryHeader` sticky `top-16` under navbar (112px chrome) | `/lessons` → redirect to `/learn`; single Learn shell with one subheader; Quiz linked from Learn/Playground; one global LanguageSwitcher |
| L7 | **Problems vs Practice are the same dashboard twice** | `app/practice/page.tsx:62` renders `ProblemsDashboardClient` with `hideLanguageSelector` | One Problems hub; Practice becomes a filter/tab or redirects to `/problems?mode=practice`; mobile tab points to Problems |
| L8 | **Auth/onboarding looks like another product** | `login/page.tsx:252` indigo gradient glass card; onboarding shown with navbar+bottom nav but login hidden | Branded auth shell (Wordmark, card, "Back to home"), tokens; onboarding uses `ConditionalLayout` immersive hide chrome; align to one accent |
| L9 | **Settings grid breakpoints inconsistent; fixed decorative blobs** | `SettingsPageClient.tsx:211` `sm:grid-cols-3` vs `:284` `md:grid-cols-3`; leaderboard `w-[700px] h-[350px]` blobs | One breakpoint scheme `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`; remove fixed blobs |
| L10 | **Misc layout issues** | onboarding Bugsy `-top-14 -left-8` clipped; login OTP `tracking-[0.35em]`; navbar `overflow-x-clip`; login `pt-24` hacks; wizard fixed `min-h-[500px]` | Place Bugsy inside card flow; constrain OTP input; remove overflow-clip traps; shell padding everywhere |

## C. UX & content

| # | Finding | Evidence | Fix direction |
|---|---------|----------|---------------|
| U1 | **Quiz ignores language selection and can crash** | `quiz/page.tsx:126` `const activeQuizzes = quizzes;` shadows language-aware set (`:68-73`); `currentQuiz`/`currentQuestion` undefined for C/C++/Java | Remove shadowing; build topics from `getActiveQuizzes()`; guard missing topic; derive "perfect" from `currentQuiz.length` |
| U2 | **Fabricated counts** | Home "700+" (`app/page.tsx:110`), Practice "700+ problems", Battle "700 Problems"/"— 100", arena data has 13 entries | Render real counts from data (`ARENA_PROBLEMS.length`, per-track counts) or remove numbers |
| U3 | **Dead-end learning loop** | `ProblemsDashboardClient.tsx:416,428` "Finish Module by Reading" links back to `/problems/${id}` | Link to `/learn?lang=…&topic=…` (lesson link pattern at `:391`) |
| U4 | **Raw technical errors leak** | Leaderboard shows Supabase `error.message` (`leaderboard/page.tsx:50,132,343`); login mentions "Supabase SMTP configuration" (`login/page.tsx:24,28`); settings `profileError.message` | Map to human copy + Retry action; log details to console |
| U5 | **Accessibility gaps** | 31 `outline-none`; only problems uses focus-visible; no `aria-current`; no reduced-motion; quiz feedback color-only; DailyJokeCard buttons title-only; missing `role="alert"` on battle error; unlabeled onboarding input | Global `focus-ring` utility; `aria-current`; `aria-pressed`/tab roles; icon+text on correct/incorrect; `aria-live`; `prefers-reduced-motion`; labels+ids; `role="alert"` |
| U6 | **Onboarding narrower than product** | Offers 2 humor options and 2 languages (`onboarding/page.tsx`) vs 8 languages / 6 humor languages | Drive from same config as LanguageSwitcher + `HUMOR_LANGUAGES`; radio semantics |
| U7 | **Battle lobby copy/validation disagree** | labels without `htmlFor`; error lacks `role=alert`; "logged in" copy despite guest mode; join enables at 4 chars vs "6-character" copy | Associate labels; enforce 6-char code; show inline error via `role="alert"`; neutral copy |
| U8 | **Playground conflates Run with Roast; hardcoded status copy** | single button "Submit & Roast (Run) 🚀🔥" (`playground/page.tsx:296`); "Compiling..." for all languages; "Cooldown (2s)..."; Reset wipes draft with no confirm | Separate "Run" and "Roast me" actions; neutral status ("Running…"); confirm/undo Reset; keep Ctrl+Enter run |
| U9 | **Practice has no zero-results state; progress squares fake dates** | filter renders nothing (`PracticeArenaClient.tsx:507`); "7d activity" squares derived from streak number (`HomeProgressHub.tsx:76-79`) | Add "No problems match" + clear filters; derive activity from real active dates or relabel truthfully |
| U10 | **Action verb inconsistency & template copy** | "Start learning"/"Browse problems"/"Battle Arena"; "Submit & Roast (Run)"; "Loading GIF..."; "Cooking... 🔥"; "Chapter {n} • Page {x}"; "View Solution →" | One verb per action ("Run", "Start quiz", "Save"); sentence case; remove `→`/`·` meta joins; real async states |
| U11 | **Settings toast stuck for signed-in users; silent no-ops** | `SettingsPageClient.tsx:119-122` guest-only timeout vs `:165`; empty username Save returns silently; battle empty code join no-op | Unified toast dismiss; inline validation messages; disable/explain disabled actions |
| U12 | **Login/auth copy leaks and awkward states** | "Didn't receive code? Resend" no handler; raw provider strings; `getAuthErrorMessage` SMTP hint | Real resend handler or disabled explanatory state; generic actionable copy |
| U13 | **Battle track changes language only for Databases** | `battle/page.tsx:100-110` `selectedLanguage` only set for Databases | Derive selected language from chosen track consistently |
| U14 | **Emoji as content/status** | "Lesson not found 😢", "Battle not found 😢", "Problem not found 😢", "No output produced (FAIL)" | Plain text with clear next step; emoji allowed only in joke/roast copy |

## Strengths to preserve (all reviewers)

- Graphite matte base + electric-violet intent (`globals.css`) and tactile pressed-button motif.
- Bugsy mascot and roast-card voice; error/not-found personality; `lib/beginnerErrors.ts`.
- Mobile segmented tabs in code workspaces; bottom-nav safe-area & 56px targets.
- Library reading measure (`max-w-4xl`), sidebar navigation, progress/streak widgets, realtime leaderboard.
- Good existing empty-state patterns (`No players found. The arena is empty.`, `CommandPalette`, locked cards).
- Genuine interactivity: Supabase realtime, quiz feedback, roast + GIF after runs, keyboard shortcuts.

## Resolution rule for implementation

When two critiques differ (e.g., one suggests keeping w3schools alias files, another unifying
routes), prefer the **smallest change that removes the user-facing contradiction** and keep
existing working code paths intact unless an issue explicitly calls for behavior change.
