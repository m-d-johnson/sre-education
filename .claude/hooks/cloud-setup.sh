#!/usr/bin/env bash
# SessionStart hook: in Claude Code cloud sessions only, install uv (which
# tools/runbook/'s setup and tests run through) if the VM lacks it. Local sessions
# exit immediately.
set -euo pipefail
[ "${CLAUDE_CODE_REMOTE:-}" = true ] || exit 0

UV_VERSION=0.13.13

if [ "$(uname -s)-$(uname -m)" != Linux-x86_64 ]; then
  echo "cloud-setup: not Linux x86_64, skipping tool install" >&2
  exit 0
fi

BIN="$HOME/.local/bin"
mkdir -p "$BIN"
export PATH="$BIN:$PATH"

if ! command -v uv >/dev/null 2>&1; then
  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT
  f=uv-x86_64-unknown-linux-gnu.tar.gz
  base="https://github.com/astral-sh/uv/releases/download/${UV_VERSION}"
  curl -fsSL --retry 3 -o "$tmp/$f" "$base/$f"
  curl -fsSL --retry 3 -o "$tmp/$f.sha256" "$base/$f.sha256"
  (cd "$tmp" && sha256sum -c --quiet "$f.sha256")
  tar -xzf "$tmp/$f" -C "$tmp"
  install -m 0755 "$tmp/uv-x86_64-unknown-linux-gnu/uv" "$tmp/uv-x86_64-unknown-linux-gnu/uvx" "$BIN/"
fi

if [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  echo "export PATH=\"$BIN:\$PATH\"" >> "$CLAUDE_ENV_FILE"
fi
