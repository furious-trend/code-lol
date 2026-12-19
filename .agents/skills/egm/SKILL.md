---
name: egm
description: Google Elephant-Goldfish Model — spec-driven development plugin. Draft with an "elephant" (context-aware assistant), review with fresh "goldfish" reviewers (zero context), then you approve the spec before implementing.
---
EGM — Elephant-Goldfish Model (Google)

Spec-driven development: draft a plan with context, then fresh reviewers read only the plan (not the conversation) and report gaps. You approve before implementing.

Core skills (sub-skills, invoke by name):
- /egm — start or resume the next workflow from your task and project context
- /egm-brainstorm — turn a half-baked concept into a structured brief (RFC summary)
- /egm-draft — turn a brief or notes into a design doc under docs/designs/, section by section
- /egm-review — fresh multi-stage review of a design doc (zero context)
- /egm-resolve — work through review findings and agree on changes
- /egm-bootstrap — create or update documentation for an existing codebase
- /egm-lite — fast-track small iterations, spec revisions, refactors, bug fixes
- /egm-review-loop — run a configured group of reviewers for a specific review task
- /egm-drift-report — compare checked-in documents with current source code

How to use:
1. Start with /egm and describe your task. It selects or resumes a workflow.
2. Draft the spec (elephant), then review with fresh agents (goldfish).
3. Review findings → you decide what to change → approve → implement.

Source: https://github.com/google/elephant-goldfish-model
Website: https://egm.dev/
