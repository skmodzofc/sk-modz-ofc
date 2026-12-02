#!/bin/bash
set -e
cd ~/sk-modz-ofc
rm -rf .next
NODE_OPTIONS="--max-old-space-size=2048" npm run build
pm2 stop all >/dev/null 2>&1 || true
mkdir -p /sdcard/Download
python3 - << 'PY'
import os, zipfile
out = "/sdcard/Download/sk-modz-latest.zip"
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d != "node_modules"]
        for f in files:
            p = os.path.join(root, f)
            zf.write(p, os.path.relpath(p, "."))
print("ZIP_UPDATED:", out, round(os.path.getsize(out) / (1024 * 1024), 2), "MB")
PY
git add .
git commit -m "auto update" || true
git push origin main

BID=$(cat .next/BUILD_ID 2>/dev/null || echo "")
echo ""
echo "⏳ Waiting for Zero-Bot Auto-Update..."
OK=0
for i in $(seq 1 22); do
  PCT=$((i * 100 / 22))
  FILLED=$((i * 20 / 22))
  BAR=$(printf "%${FILLED}s" | tr ' ' '#')
  EMPTY=$(printf "%$((20 - FILLED))s" | tr ' ' '-')
  printf "\r[%s%s] %3d%% (%ds) " "$BAR" "$EMPTY" "$PCT" "$((i * 2))"
  if [ -n "$BID" ] && curl -fsSL --max-time 3 "https://skmodz.com" 2>/dev/null | grep -q "$BID"; then
    OK=1
    break
  fi
  sleep 2
done
echo ""
if [ "$OK" = "1" ]; then
  echo "[####################] 100% ✔ Zero-Bot LIVE with new update!"
else
  echo "⚠ Zero-Bot still updating or needs 1-time Restart in Console."
fi
