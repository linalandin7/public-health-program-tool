#!/bin/bash
set -e
TASK_APP_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$TASK_APP_DIR"
TASK_NODE="$(command -v node || true)"
if [ -z "$TASK_NODE" ]; then
  TASK_NODE="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"
fi
if [ ! -x "$TASK_NODE" ]; then
  echo "Install Node.js 22.13 or newer, then open this launcher again."
  exit 1
fi
export PATH="$(dirname "$TASK_NODE"):$PATH"
if [ ! -f node_modules/next/dist/bin/next ]; then
  TASK_PNPM="$(command -v pnpm || true)"
  if [ -z "$TASK_PNPM" ]; then
    TASK_PNPM="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/fallback/pnpm"
  fi
  if [ ! -x "$TASK_PNPM" ]; then
    echo "Install pnpm, run pnpm install in this folder, and open the launcher again."
    exit 1
  fi
  "$TASK_PNPM" install
fi
printf '\nPublic Health Program Lab: http://127.0.0.1:3000\nKeep this window open. Press Control+C to stop.\n\n'
exec "$TASK_NODE" node_modules/next/dist/bin/next dev --hostname 127.0.0.1
