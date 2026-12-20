#!/usr/bin/env bash
# agent-notes: { ctx: "Design-system audit gate for banned styling, legacy tokens, outline-none and emoji inventory", deps: ["codelol/app", "codelol/components"], state: "active", last: "sato@2026-12-20" }
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGETS=("$ROOT/codelol/app" "$ROOT/codelol/components")
INCLUDES=(--include='*.tsx' --include='*.ts' --include='*.jsx' --include='*.js' --include='*.css')

# Files explicitly exempted from the legacy background check. Keep this list empty
# unless a reviewed exception is documented in docs/designs/ui-redesign/qa-report.md.
LEGACY_ALLOWLIST=()

# Files explicitly exempted from the bare outline-none check. Prefer the .focus-ring
# utility; only add paths here with a review note in the QA report.
OUTLINE_EXEMPT=()

failed=0

filter_allowlisted() {
  local list_name="$1"
  local -n allowlist_ref="$list_name"
  local line rel prefix skip
  while IFS= read -r line; do
    [ -z "$line" ] && continue
    rel="${line#"$ROOT/"}"
    skip=0
    for prefix in "${allowlist_ref[@]}"; do
      if [[ "$rel" == "$prefix"* ]]; then
        skip=1
        break
      fi
    done
    if [ "$skip" -eq 0 ]; then
      printf '%s\n' "$line"
    fi
  done
}

fail_check() {
  local label="$1"
  local matches="$2"
  printf '✗ %s\n%s\n\n' "$label" "$matches"
  failed=1
}

check_pattern() {
  local label="$1"
  local pattern="$2"
  local allowlist_name="${3:-}"
  local matches filtered

  matches="$(grep -rnE "${INCLUDES[@]}" -- "$pattern" "${TARGETS[@]}" 2>/dev/null || true)"
  if [ -n "$allowlist_name" ]; then
    filtered="$(printf '%s\n' "$matches" | filter_allowlisted "$allowlist_name")"
  else
    filtered="$matches"
  fi

  if [ -n "$filtered" ]; then
    fail_check "$label" "$filtered"
  else
    printf '✓ %s\n' "$label"
  fi
}

echo "Running CodeLOL design audit against codelol/app and codelol/components..."

check_pattern "No gradient wordmark classes" \
  'from-violet-400 via-fuchsia-400 to-cyan-400'

check_pattern "No text-[9px] or text-[10px]" \
  'text-\[(9|10)px\]'

check_pattern "No dead design tokens" \
  '--accent-lip|--color-electric-lime|--color-hyper-violet'

# Bare outline-none is only allowed when the same line pairs it with focus-visible
# (the .focus-ring utility), or when the file is documented in OUTLINE_EXEMPT.
outline_matches="$(grep -rn "${INCLUDES[@]}" -- 'outline-none' "${TARGETS[@]}" 2>/dev/null || true)"
bare_outline="$(printf '%s\n' "$outline_matches" | grep -v 'focus-visible' || true)"
bare_outline="$(printf '%s\n' "$bare_outline" | filter_allowlisted OUTLINE_EXEMPT)"
if [ -n "$bare_outline" ]; then
  fail_check "No bare outline-none (pair with focus-visible via .focus-ring)" "$bare_outline"
else
  printf '✓ No bare outline-none\n'
fi

check_pattern "No legacy zinc/#13151a backgrounds outside allowlist" \
  'bg-zinc-950|bg-zinc-900/90|bg-\[#13151a\]' \
  LEGACY_ALLOWLIST

echo
echo "Emoji inventory (manual review; jokes/roasts exempt):"
python3 - "$ROOT" <<'PY'
import pathlib
import re
import sys

root = pathlib.Path(sys.argv[1])
emoji_re = re.compile(
    "[\U0001F300-\U0001FAFF\u2600-\u27BF\u2705\u274C\u2764\u2B50\u23F3\u231B]"
)
suffixes = {".tsx", ".ts", ".jsx", ".js", ".css"}
count = 0
for base in (root / "codelol" / "app", root / "codelol" / "components"):
    for path in sorted(base.rglob("*")):
        if not path.is_file() or path.suffix not in suffixes:
            continue
        try:
            lines = path.read_text(encoding="utf-8").splitlines()
        except (UnicodeDecodeError, OSError):
            continue
        for lineno, line in enumerate(lines, start=1):
            found = emoji_re.findall(line)
            if found:
                count += len(found)
                rel = path.relative_to(root)
                print(f"  {rel}:{lineno}: {' '.join(found)}")
if count == 0:
    print("  (none)")
else:
    print(f"  total: {count}")
PY

echo
if [ "$failed" -ne 0 ]; then
  echo "DESIGN AUDIT FAILED"
  exit 1
fi
echo "DESIGN AUDIT PASSED"
