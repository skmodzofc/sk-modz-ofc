#!/bin/bash
set -e
cd ~/sk-modz-ofc
rm -rf .next
NODE_OPTIONS="--max-old-space-size=2048" npm run build
pm2 restart sk-modz-ofc || true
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
