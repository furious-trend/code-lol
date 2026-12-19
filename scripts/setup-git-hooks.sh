#!/usr/bin/env bash
# agent-notes: { ctx: "enable repo git hooks via core.hooksPath", deps: [.githooks/pre-commit], state: active, last: "sato@2026-12-20" }
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
git config core.hooksPath .githooks
echo "core.hooksPath set to .githooks"
