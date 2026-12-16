#!/bin/bash
set -e
cd ~/sk-modz-ofc
mkdir -p /sdcard/Download
python3 - << 'PY'
import os, zipfile
out = "/sdcard/Download/sk-modz-ofc-latest.zip"
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d not in ("node_modules", ".git")]
        for f in files:
            p = os.path.join(root, f)
            zf.write(p, os.path.join("sk-modz-ofc-latest", os.path.relpath(p, ".")))
print("BACKUP_DONE ✔:", out, round(os.path.getsize(out) / (1024 * 1024), 2), "MB")
PY
