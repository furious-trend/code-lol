---
agent-notes: { ctx: "EGM goldfish review findings and design resolutions", deps: ["docs/designs/ui-redesign/design.md"], state: active, last: "sato@2026-12-20" }
---

# EGM Goldfish Review — Round 1

Two fresh-context reviewers (zero conversation history) read `design.md` only and checked
feasibility against the repo. Both returned **NEEDS REWORK**; every blocking/important item was
resolved in the design before implementation.

## Reviewer 1 — design & QA lens (VM2)

| Sev | Finding | Resolution in design.md |
|-----|---------|-------------------------|
| Blocking | `/practice` redirect drops Supabase-prefetched data; `/problems` is a different component | §4/§5.3: keep both distinct surfaces; no redirect/mode param; add a two-item switcher |
| Blocking | `/lessons/[id]` consolidation undecided and test-covered | §4/§5.2: keep `/lessons` + `/lessons/[id]` and direct imports intact; restyle in place |
| Blocking | Wave-2 file ownership overlap (`B` vs `D`, `B` vs `E`) | §8 table: disjoint file sets; C consumes `NAV_ITEMS` after B; Navbar only in B |
| Blocking | Contrast/focus tokens fail on raised surfaces (`accent` 4.2:1, `faint` 4.45:1; accent ring on accent button) | §2.1: `accent-strong` for text/links/focus ring (≥6:1 all surfaces); `faint` → `#8b93a6` (5.36:1 raised); `accent` fill-only with `#0c0d10` ink (4.9:1) |
| Blocking | Required test updates unlisted | §9 "Intentionally updated tests" table (layout, multi-language, settings, problems.ui, playground) |
| Important | Unmeasurable grep acceptance | §9 automated audit gate via `scripts/design-audit.sh` |
| Important | QA plan lacks matrix/rubric/a11y tooling/fallback | §9 QA matrix, severity rubric, committed `qa-report.md`, Antigravity fallback |
| Important | Emoji/icon inventory not verified | §9 audit gate prints emoji inventory for manual QA |
| Important | Button 44px vs sm:40px contradiction | §3/§7: 44px default on coarse/touch; 40px only `sm:`+ fine-pointer toolbars |
| Minor | Accent over-decoration; 3 families; tier numbering; body tokens; main padding ownership; More-sheet focus return; forced-colors | §2.1, §2.2/§5.4, §3, §7 addressed |

## Reviewer 2 — feasibility & completeness lens (VM2 re-run after VM3 stall)

| Sev | Finding | Resolution in design.md |
|-----|---------|-------------------------|
| Blocking | Four tests assert classes/fonts the redesign replaces | §9 table enumerates each intentional update with the new semantic assertion |
| Blocking | `/lessons` redirect vs restyle ambiguous; `'use client'` page + direct test imports | §4/§5.2: keep pages rendering; no redirect; tests (`languageRouting`, `lessonExplanationPage`) pass unchanged |
| Important | `getActiveQuizzes()` is not language-aware for 5 of 8 languages | §5.4: explicit bank map (`javascript/c/cpp/java`); unsupported languages get an honest unavailable state + acceptance test |
| Important | `/practice` redirect target `mode=practice` doesn't exist | §4/§5.3: no redirect; keep `/practice` server component + shared tab switcher |
| Important | Immersive-route detection hardcodes `/login` | §4: single `isImmersiveRoute(pathname)` helper in `lib/navigation.ts` used by `ConditionalLayout` + `MobileBottomNav`, unit-tested; exits required on every immersive page |
| Important | Font vendoring assumed, not planned | §2.2: exact files committed under `codelol/app/fonts/` (`bricolage-grotesque.woff2`, `ibm-plex-sans.woff2`, `jetbrains-mono.woff2`, three OFL texts); `next/font/local`; layout test mock updated |
| Minor | Contrast number drift / faint on raised | §2.1 table recomputed with measured ratios (see above) |
| Minor | PageShell/main padding double-offset | §3: `layout.tsx` main owns mobile bottom clearance; PageShell adds no mobile bottom-nav padding |
| Minor | QA process-only acceptance | §9 requires committed `qa-report.md` + `review-egm.md` with severity counts |

## Verdict after resolution

**APPROVED FOR IMPLEMENTATION** — both reviewers' blocking/important findings are reflected in
the revised `design.md` (this file is the audit trail). Implementation proceeds via issues
A–G with file ownership as defined in §8.
