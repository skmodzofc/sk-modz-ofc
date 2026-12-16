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
      env: { ...process.env, NODE_OPTIONS: "--max-old-space-size=380" },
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

fs.writeFileSync(
  "boot.cjs",
  `const { createServer } = require("http");
const next = require("next");
const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();
app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, "0.0.0.0", () => {
    console.log("SK_MODZ_LIVE_ON_PORT_" + port);
  });
}).catch((e) => { console.error("BOOT_ERR:", e); process.exit(1); });
`
);

let child = null;
let reloading = false;
function startChild() {
  child = spawn(process.execPath, ["boot.cjs"], {
    stdio: ["ignore", "inherit", "inherit"],
    env: { ...process.env, NODE_OPTIONS: "--max-old-space-size=380", UV_THREADPOOL_SIZE: "2", NEXT_TELEMETRY_DISABLED: "1" },
  });
  child.on("exit", (c, s) => {
    if (reloading) {
      reloading = false;
      setTimeout(startChild, 300);
      return;
    }
    console.error("CHILD_EXITED:", c, s, "-> auto-respawning in 1.5s...");
    setTimeout(startChild, 1500);
  });
}
startChild();

setInterval(() => {
  if (syncGit()) {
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
  const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
  fetch(`http://127.0.0.1:${port}/api/telegram/cron`).catch(() => {});
}, 300000);
