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
        dirs[:] = [d for d in dirs if d not in ("node_modules", ".git")]
        for f in files:
            p = os.path.join(root, f)
            zf.write(p, os.path.relpath(p, "."))
print("ZIP_UPDATED:", out, round(os.path.getsize(out) / (1024 * 1024), 2), "MB")
PY
git add .
git commit -m "auto update" || true
git push -f origin main

ZB_KEY=$(grep -E '^ZB_API_KEY=' .env 2>/dev/null | head -n1 | cut -d= -f2- | tr -d '"' | tr -d "'")
if [ -n "$ZB_KEY" ]; then
  echo "🔄 Triggering Zero-Bot instant restart..."
  curl -fsSL -X POST "https://panel.zero-bot.net/api/client/servers/a3c04d7b/power" \
    -H "Authorization: Bearer $ZB_KEY" \
    -H "Content-Type: application/json" \
    -d '{"signal":"restart"}' >/dev/null 2>&1 || true
fi

BID=$(cat .next/BUILD_ID 2>/dev/null || echo "")
echo ""
echo "⏳ Waiting for Zero-Bot Auto-Update..."
OK=0
for i in $(seq 1 30); do
  PCT=$((i * 95 / 30))
  FILLED=$((i * 19 / 30))
  BAR=$(printf "%${FILLED}s" | tr ' ' '#')
  EMPTY=$(printf "%$((20 - FILLED))s" | tr ' ' '-')
  printf "\r[%s%s] %3d%% (%ds) " "$BAR" "$EMPTY" "$PCT" "$((i * 2))"
  if [ -n "$BID" ] && curl -fsSL --max-time 3 "https://skmodz.com/_next/static/${BID}/_buildManifest.js" >/dev/null 2>&1; then
    OK=1
    break
  fi
  sleep 2
done
echo ""
if [ "$OK" = "1" ]; then
  echo "[####################] 100% ✔ Zero-Bot LIVE with new update!"
else
  echo "❌ Zero-Bot auto-restart হয়নি — এক্ষুনি নিচের টিপস দেখুন বা Console থেকে ১ বার Restart দিন।"
fi
