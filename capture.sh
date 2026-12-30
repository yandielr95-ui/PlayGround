#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"
: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to an output directory}"
: "${RUNTIME_DIR:?RUNTIME_DIR must point to the worker runtime}"
/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
/usr/bin/time -p env CAPTURE_STRICT=1 CAPTURE_START_SELECTOR="#start" node "$RUNTIME_DIR/scripts/default-capture.mjs"
