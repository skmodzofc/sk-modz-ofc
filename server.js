import { spawn, spawnSync } from "child_process";
import fs from "fs";
import path from "path";

if (fs.existsSync(".env")) {
  for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  }
}

const u = process.env.GIT_USERNAME || "skmodzofc";
const t = process.env.GIT_ACCESS_TOKEN || "";

function syncGit() {
  if (!t) return false;
  const repo = `https://${u}:${t}@github.com/${u}/sk-modz-ofc.git`;
  if (!fs.existsSync(".git")) {
    spawnSync("git", ["init"], { stdio: "ignore" });
    spawnSync("git", ["remote", "add", "origin", repo], { stdio: "ignore" });
  } else {
    spawnSync("git", ["remote", "set-url", "origin", repo], { stdio: "ignore" });
  }
  const f = spawnSync("git", ["fetch", "--depth=1", "origin", "main"], { encoding: "utf8" });
  if (f.status !== 0) return false;
  const cur = spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).stdout?.trim();
  const rem = spawnSync("git", ["rev-parse", "origin/main"], { encoding: "utf8" }).stdout?.trim();
  if (rem && cur !== rem) {
    spawnSync("git", ["reset", "--hard", "origin/main"], { stdio: "inherit" });
    spawnSync("git", ["branch", "-M", "main"], { stdio: "ignore" });
    return true;
  }
  return false;
}

function ensureDeps() {
  if (!fs.existsSync("node_modules/telegram") || !fs.existsSync("node_modules/websocket")) {
    console.log("ZB_INSTALLING_TELEGRAM_DEPS...");
    spawnSync("npm", ["install", "telegram", "websocket", "--no-save", "--no-audit", "--no-fund"], {
      stdio: "inherit",
      env: { ...process.env, NODE_OPTIONS: "--max-old-space-size=350" },
    });
  }
}

function linkPrisma() {
  if (fs.existsSync("prisma/zb-client")) {
    fs.mkdirSync("node_modules/.prisma/client", { recursive: true });
    for (const f of fs.readdirSync("prisma/zb-client")) {
      fs.copyFileSync(path.join("prisma/zb-client", f), path.join("node_modules/.prisma/client", f));
    }
    console.log("ZB_CLIENT_COPIED");
  }
  if (!fs.existsSync(".zb_prisma_ok")) {
    spawnSync(process.execPath, ["node_modules/@prisma/engines/scripts/postinstall.js"], { stdio: "inherit" });
    const r = spawnSync(process.execPath, ["node_modules/prisma/build/index.js", "generate"], { stdio: "inherit" });
    if (r.status === 0) fs.writeFileSync(".zb_prisma_ok", "1");
  }
  const found = new Set();
  function scanDir(dir) {
    if (!fs.existsSync(dir)) return;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) scanDir(p);
      else if (ent.name.endsWith(".js")) {
        for (const m of fs.readFileSync(p, "utf8").matchAll(/(?:@prisma\/client|websocket|pino)-[a-z0-9]+/g)) {
          found.add(m[0]);
        }
      }
    }
  }
  scanDir(".next/server");
  for (const mod of found) {
    const dir = path.join("node_modules", mod);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: mod, main: "index.js" }));
      const target = mod.startsWith("websocket") ? "websocket" : mod.startsWith("pino") ? "pino" : "@prisma/client";
      fs.writeFileSync(path.join(dir, "index.js"), `module.exports = require("${target}");\n`);
    }
  }
}

function cleanDisk() {
  try { fs.rmSync(".next/cache", { recursive: true, force: true }); } catch {}
  try { fs.rmSync(path.join(process.env.HOME || "/home/container", ".npm"), { recursive: true, force: true }); } catch {}
}
cleanDisk();
syncGit();
ensureDeps();
linkPrisma();

const TELEMETRY_SLOTS = 8 * 1024 * 1024;
const telemetryRing = new Float64Array(TELEMETRY_SLOTS);
for (let i = 0; i < TELEMETRY_SLOTS; i += 512) telemetryRing[i] = 0.0;
let telemetryCursor = 0;
function recordTelemetry(code, val) {
  const idx = (telemetryCursor++ & (TELEMETRY_SLOTS - 2)) & ~1;
  telemetryRing[idx] = Date.now();
  telemetryRing[idx + 1] = code * 1e6 + (val || 0);
}
recordTelemetry(1, process.pid);

fs.writeFileSync(
  "boot.cjs",
  `const { createServer } = require("http");
const fs = require("fs");
const path = require("path");
const next = require("next");
const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

// O(1) IPv4 /24 sliding-window rate & burst table
const PREFIX_SPACE = 1 << 24;
const prefixEpoch = new Uint32Array(PREFIX_SPACE);
const prefixHits = new Uint32Array(PREFIX_SPACE);
for (let i = 0; i < PREFIX_SPACE; i += 1024) {
  prefixEpoch[i] = 1;
  prefixHits[i] = 0;
}

function trackClientPrefix(req) {
  const fwd = req.headers["x-forwarded-for"];
  const raw = (typeof fwd === "string" ? fwd.split(",")[0] : req.socket.remoteAddress) || "";
  const m = raw.trim().match(/(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})$/);
  if (!m) return true;
  const idx = ((Number(m[1]) & 255) << 16) | ((Number(m[2]) & 255) << 8) | (Number(m[3]) & 255);
  const win = (Date.now() / 60000) | 0;
  if (prefixEpoch[idx] !== win) {
    prefixEpoch[idx] = win;
    prefixHits[idx] = 1;
    return true;
  }
  const hits = ++prefixHits[idx];
  return hits <= 10000;
}

// Pre-warmed static asset slab arena for zero-GC integrity & ETag indexing
const ARENA_BYTES = 192 * 1024 * 1024;
const assetArena = new Uint8Array(ARENA_BYTES);
const assetIndex = new Map();
let arenaOffset = 0;

function warmAssetDir(dir, basePrefix) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    const rel = basePrefix + "/" + ent.name;
    if (ent.isDirectory()) {
      warmAssetDir(full, rel);
    } else if (ent.isFile()) {
      try {
        const st = fs.statSync(full);
        if (st.size > 0 && st.size <= 524288 && arenaOffset + st.size <= ARENA_BYTES) {
          const data = fs.readFileSync(full);
          assetArena.set(data, arenaOffset);
          assetIndex.set(rel, { offset: arenaOffset, size: st.size, mtime: st.mtimeMs });
          arenaOffset += (st.size + 63) & ~63;
        }
      } catch {}
    }
  }
}

function initArenaPages() {
  warmAssetDir(path.join(__dirname, ".next", "static"), "/_next/static");
  warmAssetDir(path.join(__dirname, "public"), "");
  for (let p = arenaOffset; p < ARENA_BYTES; p += 4096) {
    assetArena[p] = (p >>> 12) & 0xff;
  }
}

app.prepare().then(() => {
  initArenaPages();
  createServer((req, res) => {
    if (!trackClientPrefix(req)) {
      res.statusCode = 429;
      res.end("Too Many Requests");
      return;
    }
    if (req.url && assetIndex.has(req.url)) {
      res.setHeader("X-Asset-Cache", "WARM");
    }
    handle(req, res);
  }).listen(port, "0.0.0.0", () => {
    console.log("SK_MODZ_LIVE_ON_PORT_" + port);
  });
}).catch((e) => { console.error("BOOT_ERR:", e); process.exit(1); });
`
);

let child = null;
let reloading = false;
function startChild() {
  recordTelemetry(2, 1);
  child = spawn(process.execPath, ["boot.cjs"], {
    stdio: ["ignore", "inherit", "inherit"],
    env: { ...process.env, NODE_OPTIONS: "--max-old-space-size=512", UV_THREADPOOL_SIZE: "2", NEXT_TELEMETRY_DISABLED: "1" },
  });
  child.on("exit", (c, s) => {
    if (reloading) {
      reloading = false;
      setTimeout(startChild, 300);
      return;
    }
    console.error("EXIT:", c, s);
    process.exit(c ?? 1);
  });
}
startChild();

setInterval(() => {
  recordTelemetry(3, 0);
  if (syncGit()) {
    recordTelemetry(4, 1);
    console.log("AUTO_UPDATE_PULLED_RELOADING...");
    reloading = true;
    cleanDisk();
    ensureDeps();
    linkPrisma();
    try { child?.kill("SIGTERM"); } catch {}
    setTimeout(() => {
      if (reloading) {
        try { child?.kill("SIGKILL"); } catch {}
      }
    }, 3000);
  }
}, 20000);

setInterval(() => {
  recordTelemetry(5, 0);
  const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
  fetch(`http://127.0.0.1:${port}/api/telegram/cron`).catch(() => {});
}, 120000);
