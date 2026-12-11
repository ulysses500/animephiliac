#!/usr/bin/env bash
#
# run_service.sh — install, build and run the ANIMEPHILIAC site automatically.
#
# Usage:
#   ./run_service.sh                  Install if needed, build if stale, start production.
#   ./run_service.sh --build          Force a production rebuild before starting.
#   ./run_service.sh --dev            Run the development server instead.
#   ./run_service.sh --port 8080      Override the port (default 3000).
#   ./run_service.sh --host 127.0.0.1 Override the host (default 0.0.0.0).
#
# Environment:
#   PORT              Override the port.
#   HOST              Override the bind host.
#   SKIP_INSTALL=1    Skip dependency installation.
#
# Next.js loads .env.local and other env files itself, so this script does not
# need to export them. Run it from any directory; it changes to its own folder.
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

MODE="production"
FORCE_BUILD=0
PORT="${PORT:-3000}"
HOST="${HOST:-0.0.0.0}"

usage() {
  cat <<'EOF'
Usage:
  ./run_service.sh                  Install if needed, build if stale, start production.
  ./run_service.sh --build          Force a production rebuild before starting.
  ./run_service.sh --dev            Run the development server instead.
  ./run_service.sh --port 8080      Override the port (default 3000).
  ./run_service.sh --host 127.0.0.1 Override the host (default 0.0.0.0).

Environment:
  PORT              Override the port.
  HOST              Override the bind host.
  SKIP_INSTALL=1    Skip dependency installation.

Next.js loads .env.local and other env files itself, so this script does not
need to export them. Run it from any directory; it changes to its own folder.
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dev)
      MODE="development"
      shift
      ;;
    --build)
      FORCE_BUILD=1
      shift
      ;;
    --port)
      PORT="${2:?--port requires a value}"
      shift 2
      ;;
    --host)
      HOST="${2:?--host requires a value}"
      shift 2
      ;;
    -h | --help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      echo "Run ./run_service.sh --help for usage." >&2
      exit 2
      ;;
  esac
done

command -v node >/dev/null 2>&1 || {
  echo "Error: node is required but was not found in PATH." >&2
  exit 1
}
command -v npm >/dev/null 2>&1 || {
  echo "Error: npm is required but was not found in PATH." >&2
  exit 1
}

export NEXT_TELEMETRY_DISABLED=1

echo "ANIMEPHILIAC · mode=${MODE} · host=${HOST} · port=${PORT}"
echo "Node $(node --version) · npm $(npm --version)"

# Install dependencies when missing or when the lockfile changed.
if [[ "${SKIP_INSTALL:-0}" != "1" ]]; then
  if [[ ! -d node_modules ]] || [[ package-lock.json -nt node_modules/.package-lock.json ]]; then
    echo "Installing dependencies…"
    npm ci
  fi
fi

if [[ "$MODE" == "development" ]]; then
  echo "Starting development server…"
  exec npm run dev -- --hostname "$HOST" --port "$PORT"
fi

needs_build() {
  [[ -f .next/BUILD_ID ]] || return 0
  [[ "$FORCE_BUILD" == "1" ]] && return 0
  if find src package.json package-lock.json next.config.ts tsconfig.json \
    -newer .next/BUILD_ID -print -quit 2>/dev/null | grep -q .; then
    return 0
  fi
  return 1
}

if needs_build; then
  echo "Building production bundle…"
  npm run build
else
  echo "Production bundle is up to date."
fi

echo "Starting production server…"
exec npm start -- --hostname "$HOST" --port "$PORT"
