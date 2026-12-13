#!/bin/bash
# Double-click this file on macOS to preview Leo's World locally.
cd "$(dirname "$0")" || exit 1

PORT=8000
if ! lsof -ti:"$PORT" >/dev/null 2>&1; then
  nohup python3 -m http.server "$PORT" >/tmp/leo-world-preview.log 2>&1 &
  sleep 1
fi

echo "LEO's World is running:"
echo "  English  http://localhost:$PORT/en/"
echo "  Chinese  http://localhost:$PORT/cn/"
open "http://localhost:$PORT/en/"
