#!/bin/sh
# Check that a Slidev deck has exactly one `# ` heading and one speaker-notes comment per slide.
# Usage: check-notes.sh <deck.md>   (run from the module's folder)
set -eu
deck="$1"
slides=$(awk '/^```/{c=!c} !c && /^# /{n++} END{print n+0}' "$deck")
notes=$(grep -c '^<!--' "$deck" || true)
echo "$deck: $slides slides, $notes speaker notes"
test "$slides" -eq "$notes"
