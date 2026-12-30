#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
export PORT

/usr/bin/time -p npm install --ignore-scripts --no-audit --no-fund --package-lock=false
/usr/bin/time -p mkdir -p "$PROJECT_DIR/dist" /home/runner/work/_temp/omgithub-web
/usr/bin/time -p cp "$PROJECT_DIR/index.html" "$PROJECT_DIR/dist/index.html"
/usr/bin/time -p env PROJECT_DIR="$PROJECT_DIR" BUILT_DIR="$PROJECT_DIR/dist" node -e 'const fs=require("node:fs");const path="/home/runner/work/_temp/omgithub-web/deployment-output.json";fs.writeFileSync(path,JSON.stringify({project:process.env.PROJECT_DIR,directory:process.env.BUILT_DIR},null,2)+"\n")'
exec /usr/bin/time -p python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$PROJECT_DIR/dist"
