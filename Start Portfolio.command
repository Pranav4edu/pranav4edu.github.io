#!/bin/zsh
set -e
cd "$(dirname "$0")"
runtime_root="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies"
if ! command -v node >/dev/null 2>&1 && [[ -x "$runtime_root/node/bin/node" ]]; then
  export PATH="$runtime_root/node/bin:$runtime_root/bin/fallback:$PATH"
fi
if ! command -v pnpm >/dev/null 2>&1; then
  print 'Install Node.js 22.13+ and pnpm 11.19.0, then try again.'
  read -r '?Press Return to close.'
  exit 1
fi
if [[ ! -d node_modules ]]; then
  pnpm install --frozen-lockfile
fi
pnpm dev --hostname 127.0.0.1
