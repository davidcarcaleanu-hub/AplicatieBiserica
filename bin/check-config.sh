#!/usr/bin/env sh

set -eu

required_files="
AGENTS.md
docs/state.md
docs/hard-rules.md
docs/dev-environment.md
docs/testing.md
docs/conventions.md
docs/workflow.md
docs/decisions.md
docs/specs/TEMPLATE.md
docs/ai-log.md
"

for file in $required_files; do
  if [ ! -f "$file" ]; then
    echo "Missing required file: $file" >&2
    exit 1
  fi
done

echo "Repository configuration is complete."
