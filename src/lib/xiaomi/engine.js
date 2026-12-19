const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const zlib = require("zlib");
const { execFile } = require("child_process");

const PORT = 3000;
const TRACKER_URL = "https://raw.githubusercontent.com/XiaomiFirmwareUpdater/miui-updates-tracker/master/data/latest.yml";
let romCache = null, cacheTime = 0, modelsCache = null, modelsTime = 0;
const dlTasks = new Map();
const dlAborts = new Map();
const prewarmCache = new Map();
const prewarmTasks = new Map();
const prewarmProgress = new Map();

async function fetchRangeWithTimeout(mUrl, rangeHdr) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(mUrl, { headers: { Range: rangeHdr, "User-Agent": "XiaomiRomTool/5.1" }, signal: ctrl.signal });
    if (!res.ok && res.status !== 206) throw new Error("HTTP " + res.status);
    return res;
  } finally { clearTimeout(timer); }
}

async function fetchChunkParallel(pPath, startByte, endByte, onBytes) {
  const cdns = ["https://cdnorg.d.miui.com" + pPath, "https://bn.d.miui.com" + pPath];
  const totalLen = endByte - startByte + 1;
  const CHUNKS = totalLen > 4 * 1048576 ? 4 : 1;
  const step = Math.ceil(totalLen / CHUNKS);
  const parts = new Array(CHUNKS);
  await Promise.all(Array.from({ length: CHUNKS }, async (_, idx) => {
    const s = startByte + idx * step;
    const e = Math.min(endByte, s + step - 1);
    if (s > e) { parts[idx] = Buffer.alloc(0); return; }
    for (let att = 0; att < 3; att++) {
      let got = 0;
      try {
        const res = await fetchRangeWithTimeout(cdns[(idx + att) % cdns.length], `bytes=${s}-${e}`);
        const bufs = [], reader = res.body.getReader();
        while (true) {
          const { done, value } = await Promise.race([reader.read(), new Promise((_, rej) => setTimeout(() => rej(new Error("Stall")), 8000))]);
          if (done) break;
          bufs.push(Buffer.from(value));
          got += value.length;
          onBytes(value.length);
        }
        parts[idx] = Buffer.concat(bufs);
        return;
      } catch (err) {
        onBytes(-got);
        if (att === 2) throw err;
      }
    }
  }));
  return Buffer.concat(parts);
}

async function prewarmBootPartitions(url, parsed, partNames) {
  if (prewarmTasks.has(url)) return prewarmTasks.get(url);
  const job = (async () => {
    if (!prewarmCache.has(url)) prewarmCache.set(url, new Map());
    const map = prewarmCache.get(url);
    const selected = partNames.map((n) => parsed.parts.find((p) => p.name.toLowerCase() === n.toLowerCase())).filter(Boolean);
    const pPath = new URL(url).pathname;
    const totalBytes = selected.reduce((acc, p) => acc + p.ops.reduce((a, o) => a + (o.type !== 6 ? o.dataLength : 0), 0), 0) || 1;
    let loaded = 0; const t0 = Date.now();

    await Promise.all(selected.map(async (part) => {
      if (map.has(part.name.toLowerCase())) return;
      const total = part.sz || part.ops.reduce((a, o) => a + o.exts.reduce((x, e) => x + e.nb, 0), 0) * parsed.bs;
      const outBuf = Buffer.alloc(total);
      const ops = part.ops.filter((op) => op.type !== 6 && op.dataLength > 0);
      if (ops.length > 0) {
        const minOff = Math.min(...ops.map((o) => o.dataOffset));
        const maxEnd = Math.max(...ops.map((o) => o.dataOffset + o.dataLength));
        const bigBuf = await fetchChunkParallel(pPath, parsed.dataOff + minOff, parsed.dataOff + maxEnd - 1, (delta) => {
          loaded = Math.max(0, loaded + delta);
          const sec = Math.max(0.1, (Date.now() - t0) / 1000);
          prewarmProgress.set(url, {
            percent: Math.min(99, Number(((loaded / totalBytes) * 100).toFixed(1))),
            downloadedMB: (loaded / 1048576).toFixed(1),
            totalLabel: (totalBytes / 1048576).toFixed(1) + " MB",
            speedMBs: (loaded / 1048576 / sec).toFixed(2),
          });
        });
        for (let k = 0; k < ops.length; k += 8) {
          await Promise.all(ops.slice(k, k + 8).map(async (op) => {
            const raw = bigBuf.subarray(op.dataOffset - minOff, op.dataOffset - minOff + op.dataLength);
            let dec = raw;
            if (op.type === 1) dec = await runCmd("bzip2", ["-dc"], raw);
            else if (op.type === 8) dec = await runCmd("xz", ["-dc"], raw);
            else if (op.type === 14) dec = await runCmd("zstd", ["-dc"], raw);
            let rp = 0;
            for (const ex of op.exts) { dec.subarray(rp, rp + ex.nb * parsed.bs).copy(outBuf, ex.sb * parsed.bs); rp += ex.nb * parsed.bs; }
          }));
        }
      }
      map.set(part.name.toLowerCase(), outBuf);
    }));
  })();
  const wrapped = job.catch((e) => { prewarmTasks.delete(url); throw e; });
  prewarmTasks.set(url, wrapped);
  return wrapped;
}

function getDownloadBaseDir() {
  const d = path.join(process.cwd(), ".xm-tmp");
  fs.mkdirSync(d, { recursive: true });
  return d;
}

function verifyImgBuffer(name, buf) {
  if (!buf || buf.length < 64) return false;
  const n = name.toLowerCase();
  const magic = buf.subarray(0, 8).toString("ascii");
  if (n.includes("boot") || n.includes("recovery")) return magic.startsWith("ANDROID!");
  if (n.includes("vbmeta")) return buf.subarray(0, 4).toString("ascii") === "AVB0";
  if (n.includes("dtbo")) return buf.readUInt32BE(0) === 0xd7b7ab1e || buf.readUInt32BE(0) === 0xd00dfeed;
  return buf.some((b) => b !== 0);
}

function formatExactSize(bytes) {
  if (!bytes || bytes <= 0) return "0 KB";
  const kb = Math.round(bytes / 1024);
  if (bytes < 1048576) return `${kb.toLocaleString()} KB`;
  return `${(bytes / 1048576).toFixed(2)} MB (${kb.toLocaleString()} KB)`;
}

function parseSimpleYamlList(text) {
  const items = [];
  let cur = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    if (trimmed.startsWith("- ")) {
      if (cur) items.push(cur);
      cur = {};
      const rest = trimmed.slice(2).trim();
      const idx = rest.indexOf(":");
      if (idx > 0) cur[rest.slice(0, idx).trim()] = rest.slice(idx + 1).trim().replace(/^['"]|['"]$/g, "");
    } else if (cur) {
      const idx = trimmed.indexOf(":");
      if (idx > 0) cur[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, "");
    }
  }
  if (cur) items.push(cur);
  return items.map((r) => ({ ...r, device: r.device || r.name || r.codename || "" }));
}

async function getRoms() {
  if (romCache && Date.now() - cacheTime < 1800000) return romCache;
  const res = await fetch(TRACKER_URL, { headers: { "User-Agent": "XiaomiRomTool/4.2" } });
  if (!res.ok) throw new Error("Failed to fetch ROM list: " + res.status);
  const text = await res.text();
  romCache = parseSimpleYamlList(text).filter(
    (r) => ["fastboot", "recovery"].includes((r.method || "").toLowerCase()) && (r.link || "").includes("d.miui.com")
  );
  cacheTime = Date.now();
  return romCache;
}

async function getAllModels() {
  if (modelsCache && Date.now() - modelsTime < 3600000) return modelsCache;
  const s = new Set();
  const addClean = (raw) => {
    String(raw || "").split("/").forEach((p) => {
      const clean = p.replace(/\s+(Global|EEA|Europe|India|China|Indonesia|Russia|Taiwan|Turkey|Japan)$/i, "").trim();
      if (clean && clean.length > 2) s.add(clean);
    });
  };
  try {
    const [r1, r2] = await Promise.all([
      getRoms(),
      fetch(DEVICES_URL, { signal: AbortSignal.timeout(5000) }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]);
    r1.forEach((r) => addClean(r.device));
    if (r2 && typeof r2 === "object") Object.values(r2).forEach((d) => addClean(d?.name || d));
  } catch {}
  modelsCache = Array.from(s).sort((a, b) => a.localeCompare(b));
  modelsTime = Date.now();
  return modelsCache;
}
const DEVICES_URL = "https://raw.githubusercontent.com/XiaomiFirmwareUpdater/xiaomi_devices/master/devices.json";

const MODEL_MAP = {
  "24094RAD4G": { name: "Redmi Note 14 5G", codename: "beryl" },
  "24094RAD4I": { name: "Redmi Note 14 5G India", codename: "beryl" },
  "24117RN76G": { name: "Redmi Note 14 4G", codename: "tanzanite" },
  "24090RA29G": { name: "Redmi Note 14 Pro 5G", codename: "malachite" },
  "24115RA8EG": { name: "Redmi Note 14 Pro+ 5G", codename: "amethyst" },
  "2312DRA50G": { name: "Redmi Note 13 Pro 5G", codename: "garnet" },
  "2312DRAABG": { name: "Redmi Note 13 5G", codename: "gold" },
  "23129RAA4G": { name: "Redmi Note 13 4G", codename: "sapphire" },
  "23090RA98G": { name: "Redmi Note 13 Pro+ 5G", codename: "zircon" },
  "23127PN0CG": { name: "Xiaomi 14", codename: "houji" },
  "24129PN74G": { name: "Xiaomi 15", codename: "dada" },
  "23049PCD8G": { name: "POCO F5", codename: "marble" },
  "24069PC21G": { name: "POCO F6", codename: "peridot" },
  "2311DRK48G": { name: "POCO X6 Pro", codename: "duchamp" },
  "21091116I": { name: "Redmi Note 11T 5G", codename: "evergo" },
};

function getRegion(c = "", v = "") {
  const ver = v.toUpperCase();
  const reg2 = (ver.match(/\.[A-Z]{3}([A-Z]{2})[A-Z]{2}$/) || [])[1] || "";
  if (reg2 === "MI" || ver.includes("MIXM")) return "global";
  if (reg2 === "EU") return "eea";
  if (reg2 === "IN") return "in";
  if (reg2 === "ID") return "id";
  if (reg2 === "RU") return "ru";
  if (reg2 === "TW") return "tw";
  if (reg2 === "TR") return "tr";
  if (reg2 === "JP") return "jp";
  if (reg2 === "CN") return "cn";
  if (ver.includes("EUXM")) return "eea";
  if (ver.includes("INXM")) return "in";
  if (ver.includes("IDXM")) return "id";
  if (ver.includes("RUXM")) return "ru";
  if (ver.includes("TWXM")) return "tw";
  if (ver.includes("TRXM")) return "tr";
  if (ver.includes("JPXM")) return "jp";
  if (ver.includes("CNXM")) return "cn";
  const l = c.toLowerCase();
  if (l.endsWith("_eea_global")) return "eea";
  if (l.endsWith("_in_global")) return "in";
  if (l.endsWith("_id_global")) return "id";
  if (l.endsWith("_ru_global")) return "ru";
  if (l.endsWith("_tw_global")) return "tw";
  if (l.endsWith("_tr_global")) return "tr";
  if (l.endsWith("_jp_global")) return "jp";
  if (l.endsWith("_global")) return "global";
  return "cn";
}

function baseCode(c = "") { return c.toLowerCase().replace(/_(dc|eea|in|id|ru|tw|tr|jp|lm|or|vf|tm|kr)_global$/, "").replace(/_global$/, ""); }
function stripRegion(n = "") { return n.replace(/\s+(Global|EEA|Europe|India|China|Indonesia|Russia|Taiwan|Turkey|Japan)$/i, "").trim().toLowerCase(); }
function toFast(url) { try { return "https://cdnorg.d.miui.com" + new URL(url).pathname; } catch { return url; } }

function osMatch(ver = "", q = "") {
  const s = q.trim().toLowerCase();
  if (!s || ["latest", "current", "all"].includes(s)) return true;
  const v = ver.toLowerCase();
  if (s.includes("hyperos 4") || s === "os4") return v.startsWith("os4.");
  if (s.includes("hyperos 3") || s === "os3") return v.startsWith("os3.");
  if (s.includes("hyperos 2") || s === "os2") return v.startsWith("os2.");
  if (s.includes("hyperos 1") || s === "os1") return v.startsWith("os1.");
  if (s === "hyperos") return v.startsWith("os");
  if (s === "miui") return v.startsWith("v");
  if (s.startsWith("miui ")) return v.startsWith("v" + s.replace("miui ", "").trim() + ".");
  return v.includes(s) || v.includes(s.replace(/^hyperos\s*/i, "os"));
}

async function queryLiveXiaomi(codename, region = "global") {
  try {
    const suffix = region === "cn" ? "" : region === "global" ? "_global" : `_${region}_global`;
    const r = await fetch(`https://update.miui.com/updates/miota-fullrom.php?d=${encodeURIComponent(codename + suffix)}&b=F&r=${region}&n=&l=en_US`, { signal: AbortSignal.timeout(4500) });
    if (!r.ok) return null;
    const d = await r.json();
    const rom = d?.LatestFullRom;
    if (!rom?.filename || !rom?.version) return null;
    return {
      device: rom.device || codename, codename: codename + suffix, region: getRegion(codename + suffix, rom.version), version: rom.version,
      android: rom.codebase || "Latest", branch: "Stable", method: rom.filename.endsWith(".tgz") ? "Fastboot" : "Recovery",
      size: rom.filesize || "Official", date: "Current Latest", link: `https://cdnorg.d.miui.com/${rom.version}/${rom.filename}`,
    };
  } catch { return null; }
}

async function queryUniversalWeb(v, codename = "") {
  const out = [];
  const getGb = async (u) => { try { const b = await getSize(u); return (b / 1073741824).toFixed(2) + " GB"; } catch { return null; } };
  try {
    const q1 = encodeURIComponent(`"${v}"`);
    const q2 = codename ? encodeURIComponent(`"${codename}_dc_global" OR "${codename}_global" "${v}"`) : q1;
    const urls = [
      `https://www.bing.com/search?q=${q1}`,
      `https://www.bing.com/search?q=${q2}`,
      `https://xmfirmwareupdater.com/hyperos/${encodeURIComponent(codename || "creek")}/`
    ];
    const pages = await Promise.all(urls.map(u => fetch(u, {
      headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36", "Accept-Language": "en-US,en;q=0.9" },
      signal: AbortSignal.timeout(6000)
    }).then(r => r.ok ? r.text() : "").catch(() => "")));
    let combined = pages.join("\n");

    const romLinks = combined.match(/https?:\/\/onfix\.cn\/rom\/\d+/gi) || [];
    if (romLinks.length > 0) {
      const details = await Promise.all(romLinks.slice(0, 3).map(u => fetch(u, { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(5000) }).then(r => r.ok ? r.text() : "").catch(() => "")));
      combined += "\n" + details.join("\n");
    }

    const escV = v.replace(/\./g, "\\.");
    const zipRx = new RegExp(`[a-z0-9_]+-ota_full-${escV}-[^"\x27\s<>\\)]+\\.zip`, "gi");
    const tgzRx = new RegExp(`[a-z0-9_]+_images_${escV}_[^"\x27\s<>\\)]+\\.tgz`, "gi");

    const zips = Array.from(new Set(combined.match(zipRx) || []));
    const tgzs = Array.from(new Set(combined.match(tgzRx) || []));

    const findWorkingCdn = async (ver, fname) => {
      const cdns = ["https://cdnorg.d.miui.com", "https://bn.d.miui.com", "https://ultimateota.d.miui.com", "https://bigota.d.miui.com"];
      for (const base of cdns) {
        const u = `${base}/${ver}/${fname}`;
        const sz = await getGb(u);
        if (sz) return { link: u, size: sz };
      }
      return { link: `https://bigota.d.miui.com/${ver}/${fname}`, size: "Official" };
    };

    for (const fname of tgzs.slice(0, 2)) {
      const { link, size } = await findWorkingCdn(v, fname);
      const cn = fname.split("_images_")[0];
      out.push({ device: cn, codename: cn, region: getRegion(cn, v), version: v, android: v.startsWith("V") ? "MIUI" : "HyperOS", branch: "Stable", method: "Fastboot", size, date: "Current ROM", link });
    }
    for (const fname of zips.slice(0, 2)) {
      const { link, size } = await findWorkingCdn(v, fname);
      const cn = fname.split("-ota_full-")[0];
      out.push({ device: cn, codename: cn, region: getRegion(cn, v), version: v, android: v.startsWith("V") ? "MIUI" : "HyperOS", branch: "Stable", method: "Recovery", size, date: "Current ROM", link });
    }
  } catch {}
  return out;
}

function decodeXmDevalue(arr) {
  const memo = new Map();
  const resolve = (v) => {
    if (typeof v !== "number") return v;
    if (v < 0 || v >= arr.length) return null;
    if (memo.has(v)) return memo.get(v);
    const val = arr[v];
    if (Array.isArray(val)) {
      const out = [];
      memo.set(v, out);
      for (const item of val) out.push(resolve(item));
      return out;
    }
    if (val && typeof val === "object") {
      const out = {};
      memo.set(v, out);
      for (const [k, idx] of Object.entries(val)) out[k] = resolve(idx);
      return out;
    }
    memo.set(v, val);
    return val;
  };
  return resolve(0);
}

async function queryArchive(codename, verQuery) {
  try {
    let v = verQuery.trim().toUpperCase().replace(/[()]/g, ".");
    v = v.replace(/\.{2,}/g, ".").replace(/\.$/, "");
    if (/^\d+\.\d+/.test(v) && !v.startsWith("OS") && !v.startsWith("V")) {
      const major = parseInt(v.split(".")[0], 10);
      v = (major >= 10 ? "V" : "OS") + v;
    }
    const hdrs = {
      "User-Agent": "Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36",
      "Accept": "application/json,text/html,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9"
    };
    const out = [];
    const seen = new Set();
    const dbg = [];
    globalThis.__xmArchDebug = dbg;
    const getGb = async (u) => { try { const b = await getSize(u); return (b / 1073741824).toFixed(2) + " GB"; } catch { return null; } };
    const findCdn = async (fname) => {
      const cdns = ["https://cdnorg.d.miui.com", "https://bn.d.miui.com", "https://ultimateota.d.miui.com", "https://bigota.d.miui.com"];
      for (const base of cdns) {
        const u = base + "/" + v + "/" + fname;
        const sz = await getGb(u);
        if (sz) return { link: u, size: sz };
      }
      return { link: "https://cdnorg.d.miui.com/" + v + "/" + fname, size: "Archive" };
    };

    // 1. Primary: XM Firmware Updater SvelteKit __data.json (works on Zero-Bot datacenter IPs)
    const basePath = v.startsWith("V") ? "miui" : "hyperos";
    const jsonUrls = [
      "https://xmfirmwareupdater.com/" + basePath + "/" + encodeURIComponent(codename) + "/stable/" + encodeURIComponent(v) + "/__data.json",
      "https://xmfirmwareupdater.com/" + basePath + "/" + encodeURIComponent(codename) + "/stable%20beta/" + encodeURIComponent(v) + "/__data.json"
    ];
    for (const ju of jsonUrls) {
      const j = await fetch(ju, { headers: hdrs, signal: AbortSignal.timeout(10000) })
        .then(r => { dbg.push("xmj:" + r.status); return r.ok ? r.json() : null; })
        .catch(e => { dbg.push("xmj_err:" + e.message); return null; });
      if (!j || !Array.isArray(j.nodes)) continue;
      for (const node of j.nodes) {
        if (!node || !Array.isArray(node.data)) continue;
        const decoded = decodeXmDevalue(node.data);
        const variants = Array.isArray(decoded?.variants) ? decoded.variants : [];
        for (const vr of variants) {
          const files = Array.isArray(vr?.files) ? vr.files : [];
          for (const f of files) {
            const rawStr = JSON.stringify(f || {});
            const mType = /fastboot/i.test(String(f?.type || f?.method || "")) || /\.tgz/i.test(rawStr) ? "Fastboot" : "Recovery";
            const urlM = rawStr.match(/https?:\/\/(?:cdnorg|bn|ultimateota|bigota)\.d\.miui\.com\/[^"'\s<>\\]+\.(?:tgz|zip)/i);
            const fnM = rawStr.match(/[a-zA-Z0-9_.-]+\.(?:tgz|zip)/i);
            const dedupKey = mType + ":" + (fnM ? fnM[0] : (urlM ? urlM[0] : ""));
            if (!dedupKey || dedupKey.endsWith(":") || seen.has(dedupKey)) continue;
            seen.add(dedupKey);
            let link = urlM ? toFast(urlM[0]) : "";
            let size = String(f?.size || "");
            if (!link && fnM) {
              const found = await findCdn(fnM[0]);
              link = found.link;
              if (!size) size = found.size;
            }
            if (!link) continue;
            if (!size) size = (await getGb(link)) || mType;
            out.push({
              device: vr.name || codename,
              codename: vr.codename || codename,
              region: getRegion(vr.codename || codename, v),
              version: v,
              android: String(vr.android || (v.startsWith("V") ? "MIUI" : "HyperOS")),
              branch: "Stable",
              method: mType,
              size,
              date: String(f?.date || vr.date || "Archive").slice(0, 10),
              link
            });
          }
        }
      }
      if (out.length > 0) break;
    }

    // 2. Fallback: raw filename scan on XM JSON text (in case schema changes)
    if (out.length === 0) {
      const escV = v.replace(/\./g, "\\.");
      const tgzNameRx = new RegExp("[a-z0-9_]+_images_" + escV + "_[^\"'\\s<>\\)]+\\.tgz", "gi");
      const zipNameRx = new RegExp("(?:miui_[a-z0-9_]+_" + escV + "_[^\"'\\s<>\\)]+|[a-z0-9_]+-ota_full-" + escV + "-[^\"'\\s<>\\)]+)\\.zip", "gi");
      for (const ju of jsonUrls) {
        const txt = await fetch(ju, { headers: hdrs, signal: AbortSignal.timeout(10000) }).then(r => r.ok ? r.text() : "").catch(() => "");
        if (!txt) continue;
        for (const fn of Array.from(new Set(txt.match(tgzNameRx) || [])).slice(0, 1)) {
          if (seen.has("Fastboot:" + fn)) continue; seen.add("Fastboot:" + fn);
          const { link, size } = await findCdn(fn);
          out.push({ device: codename, codename, region: getRegion(codename, v), version: v, android: v.startsWith("V") ? "MIUI" : "HyperOS", branch: "Stable", method: "Fastboot", size, date: "Archive", link });
        }
        for (const fn of Array.from(new Set(txt.match(zipNameRx) || [])).slice(0, 1)) {
          if (seen.has("Recovery:" + fn)) continue; seen.add("Recovery:" + fn);
          const { link, size } = await findCdn(fn);
          out.push({ device: codename, codename, region: getRegion(codename, v), version: v, android: v.startsWith("V") ? "MIUI" : "HyperOS", branch: "Stable", method: "Recovery", size, date: "Archive", link });
        }
        if (out.length > 0) break;
      }
    }

    dbg.push("out:" + out.length);
    return out;
  } catch (e) {
    globalThis.__xmArchDebug = ["fatal:" + e.message];
    return [];
  }
}

async function fetchRange(url, start, end) {
  const r = await fetch(url, { headers: { Range: `bytes=${start}-${end}`, "User-Agent": "XiaomiRomTool/4.2" } });
  if (!r.ok && r.status !== 206) throw new Error("Range HTTP " + r.status);
  return Buffer.from(await r.arrayBuffer());
}

async function getSize(url) {
  try {
    const h = await fetch(url, { method: "HEAD", headers: { "User-Agent": "XiaomiRomTool/4.2" } });
    const l = h.headers.get("content-length");
    if (h.ok && l && Number(l) > 0) return Number(l);
  } catch {}
  const r = await fetch(url, { headers: { Range: "bytes=0-0", "User-Agent": "XiaomiRomTool/4.2" } });
  const m = (r.headers.get("content-range") || "").match(/\/(\d+)$/);
  if (m) return Number(m[1]);
  throw new Error("Could not read file size.");
}

async function multiThreadDownload(url, outPath, taskId, folderPath, filename) {
  const pathPart = new URL(url).pathname;
  const mirrorUrls = [
    "https://cdnorg.d.miui.com" + pathPart,
    "https://bn.d.miui.com" + pathPart,
    "https://bigota.d.miui.com" + pathPart,
  ];

  let activeUrl = url, total = 0;
  for (const mu of mirrorUrls) {
    try { total = await getSize(mu); if (total > 0) { activeUrl = mu; break; } } catch {}
  }
  if (!total) throw new Error("Server did not return file size from any Xiaomi mirror.");

  const THREADS = 12;
  const chunkSize = Math.ceil(total / THREADS);
  const partLoaded = new Array(THREADS).fill(0);
  const t0 = Date.now();

  const updateProgress = () => {
    const loaded = partLoaded.reduce((a, b) => a + b, 0);
    const sec = Math.max(0.1, (Date.now() - t0) / 1000);
    const prevLim = dlTasks.get(taskId)?.limitMBs || 0;
    dlTasks.set(taskId, {
      id: taskId, filename, status: "downloading", limitMBs: prevLim, folderPath, outPath,
      percent: Math.min(99.9, Number(((loaded / total) * 100).toFixed(1))),
      downloadedMB: (loaded / 1048576).toFixed(1),
      totalLabel: (total / 1073741824).toFixed(2) + " GiB",
      speedMBs: (loaded / 1048576 / sec).toFixed(2),
      etaSec: Math.max(0, Math.round((total - loaded) / Math.max(1, loaded / sec))),
    });
  };

  const partFiles = [];
  try {
    await Promise.all(
      Array.from({ length: THREADS }, async (_, i) => {
        const start = i * chunkSize;
        const end = Math.min(total - 1, (i + 1) * chunkSize - 1);
        const expected = end - start + 1;
        if (start > end) return;
        const partPath = outPath + ".part" + i;
        partFiles[i] = partPath;

        for (let attempt = 1; attempt <= 4; attempt++) {
          partLoaded[i] = 0;
          try {
            const threadMirrors = ["https://cdnorg.d.miui.com" + pathPart, "https://bn.d.miui.com" + pathPart];
            const mUrl = threadMirrors[i % threadMirrors.length];
            const ac = dlAborts.get(taskId);
            const res = await fetch(mUrl, { headers: { Range: `bytes=${start}-${end}`, "User-Agent": "XiaomiRomTool/5.2" }, signal: ac ? ac.signal : undefined });
            if (res.status !== 206 && res.status !== 200) throw new Error("HTTP " + res.status);
            const ws = fs.createWriteStream(partPath);
            const reader = res.body.getReader();
            let got = 0;
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              const buf = Buffer.from(value);
              if (!ws.write(buf)) await new Promise((r) => ws.once("drain", r));
              got += buf.length;
              partLoaded[i] = got;
              updateProgress();
              const curTask = dlTasks.get(taskId);
              if (curTask && curTask.limitMBs > 0) {
                const elapsed = Math.max(0.05, (Date.now() - t0) / 1000);
                const totalGot = partLoaded.reduce((a, b) => a + b, 0);
                const targetTime = totalGot / (curTask.limitMBs * 1048576);
                if (targetTime > elapsed) await new Promise((r) => setTimeout(r, Math.min(500, (targetTime - elapsed) * 1000)));
              }
            }
            await new Promise((r) => ws.end(r));
            if (got !== expected) throw new Error(`Part ${i} incomplete: ${got}/${expected}`);
            return;
          } catch (e) {
            if (attempt === 4) throw e;
            await new Promise((r) => setTimeout(r, 1000 * attempt));
          }
        }
      })
    );

    const tmpOut = outPath + ".merging";
    const outStream = fs.createWriteStream(tmpOut);
    for (let i = 0; i < THREADS; i++) {
      if (!partFiles[i]) continue;
      await new Promise((resolve, reject) => {
        const rs = fs.createReadStream(partFiles[i]);
        rs.on("error", reject);
        rs.on("end", () => { try { fs.unlinkSync(partFiles[i]); } catch {} resolve(); });
        rs.pipe(outStream, { end: false });
      });
    }
    await new Promise((r) => outStream.end(r));
    if (fs.statSync(tmpOut).size !== total) throw new Error("Final file size mismatch!");
    fs.renameSync(tmpOut, outPath);

    const sec = Math.max(0.1, (Date.now() - t0) / 1000);
    dlTasks.set(taskId, {
      id: taskId, filename, status: "done", percent: 100, folderPath, outPath,
      downloadedMB: (total / 1048576).toFixed(1),
      totalLabel: (total / 1073741824).toFixed(2) + " GiB",
      speedMBs: (total / 1048576 / sec).toFixed(2),
      elapsedSec: sec.toFixed(2),
    });
  } catch (err) {
    partFiles.forEach((p) => { try { if (p) fs.unlinkSync(p); } catch {} });
    throw err;
  }
}

async function readZipDir(url) {
  const size = await getSize(url);
  const tailSize = Math.min(65558, size), tail = await fetchRange(url, size - tailSize, size - 1);
  let eocd = -1;
  for (let i = tail.length - 22; i >= 0; i--) if (tail.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd === -1) throw new Error("Invalid ZIP file.");
  let cdSize = tail.readUInt32LE(eocd + 12), cdOff = tail.readUInt32LE(eocd + 16);
  if (cdOff === 0xffffffff || cdSize === 0xffffffff) {
    const loc = eocd - 20;
    if (loc >= 0 && tail.readUInt32LE(loc) === 0x07064b50) {
      const z64 = await fetchRange(url, Number(tail.readBigUInt64LE(loc + 8)), Number(tail.readBigUInt64LE(loc + 8)) + 55);
      cdSize = Number(z64.readBigUInt64LE(40)); cdOff = Number(z64.readBigUInt64LE(48));
    }
  }
  const cd = await fetchRange(url, cdOff, cdOff + cdSize - 1);
  const entries = []; let p = 0;
  while (p + 46 <= cd.length && cd.readUInt32LE(p) === 0x02014b50) {
    const method = cd.readUInt16LE(p + 10);
    let cSize = cd.readUInt32LE(p + 20), uSize = cd.readUInt32LE(p + 24);
    const nLen = cd.readUInt16LE(p + 28), eLen = cd.readUInt16LE(p + 30), cLen = cd.readUInt16LE(p + 32);
    let lOff = cd.readUInt32LE(p + 42);
    const name = cd.subarray(p + 46, p + 46 + nLen).toString("utf8");
    if (cSize === 0xffffffff || uSize === 0xffffffff || lOff === 0xffffffff) {
      let ep = p + 46 + nLen, ee = ep + eLen;
      while (ep + 4 <= ee) {
        const tag = cd.readUInt16LE(ep), sz = cd.readUInt16LE(ep + 2);
        if (tag === 0x0001) {
          let x = ep + 4;
          if (uSize === 0xffffffff) { uSize = Number(cd.readBigUInt64LE(x)); x += 8; }
          if (cSize === 0xffffffff) { cSize = Number(cd.readBigUInt64LE(x)); x += 8; }
          if (lOff === 0xffffffff) lOff = Number(cd.readBigUInt64LE(x));
          break;
        }
        ep += 4 + sz;
      }
    }
    entries.push({ name, method, cSize, uSize, lOff }); p += 46 + nLen + eLen + cLen;
  }
  return { size, entries };
}

async function entryOffset(url, e) {
  const lh = await fetchRange(url, e.lOff, e.lOff + 29);
  return e.lOff + 30 + lh.readUInt16LE(26) + lh.readUInt16LE(28);
}

function readVarint(b, o) { let r = 0n, s = 0n, p = o; while (p < b.length) { const c = BigInt(b[p++]); r |= (c & 0x7fn) << s; if ((c & 0x80n) === 0n) break; s += 7n; } return { v: Number(r), n: p }; }
function parseExt(b) { let p = 0, sb = 0, nb = 0; while (p < b.length) { const t = readVarint(b, p); p = t.n; const f = t.v >>> 3, w = t.v & 7; if (w === 0) { const x = readVarint(b, p); p = x.n; if (f === 1) sb = x.v; else if (f === 2) nb = x.v; } else if (w === 2) { const l = readVarint(b, p); p = l.n + l.v; } else break; } return { sb, nb }; }
function parseOp(b) { let p = 0, type = 0, dataOffset = 0, dataLength = 0; const exts = []; while (p < b.length) { const t = readVarint(b, p); p = t.n; const f = t.v >>> 3, w = t.v & 7; if (w === 0) { const x = readVarint(b, p); p = x.n; if (f === 1) type = x.v; else if (f === 2) dataOffset = x.v; else if (f === 3) dataLength = x.v; } else if (w === 2) { const l = readVarint(b, p); const sub = b.subarray(l.n, l.n + l.v); p = l.n + l.v; if (f === 6) exts.push(parseExt(sub)); } else break; } return { type, dataOffset, dataLength, exts }; }
function parsePart(b) { let p = 0, name = "", ops = [], sz = 0; while (p < b.length) { const t = readVarint(b, p); p = t.n; const f = t.v >>> 3, w = t.v & 7; if (w === 0) p = readVarint(b, p).n; else if (w === 2) { const l = readVarint(b, p); const sub = b.subarray(l.n, l.n + l.v); p = l.n + l.v; if (f === 1) name = sub.toString("utf8"); else if (f === 7) { let q = 0; while (q < sub.length) { const t2 = readVarint(sub, q); q = t2.n; if ((t2.v & 7) === 0) { const v2 = readVarint(sub, q); q = v2.n; if ((t2.v >>> 3) === 1) sz = v2.v; } else if ((t2.v & 7) === 2) { const l2 = readVarint(sub, q); q = l2.n + l2.v; } else break; } } else if (f === 8) ops.push(parseOp(sub)); } else break; } return { name, sz, ops }; }

async function parsePayload(url, baseOff) {
  const hdr = await fetchRange(url, baseOff, baseOff + 31);
  if (hdr.subarray(0, 4).toString("ascii") !== "CrAU") throw new Error("Invalid payload.bin");
  const ver = Number(hdr.readBigUInt64BE(4)), mSize = Number(hdr.readBigUInt64BE(12));
  const hSize = ver >= 2 ? 24 : 20, sigSize = ver >= 2 ? hdr.readUInt32BE(20) : 0;
  const mb = await fetchRange(url, baseOff + hSize, baseOff + hSize + mSize - 1);
  let p = 0, bs = 4096; const parts = [];
  while (p < mb.length) { const t = readVarint(mb, p); p = t.n; const f = t.v >>> 3, w = t.v & 7; if (w === 0) { const x = readVarint(mb, p); p = x.n; if (f === 3) bs = x.v; } else if (w === 2) { const l = readVarint(mb, p); const sub = mb.subarray(l.n, l.n + l.v); p = l.n + l.v; if (f === 13) parts.push(parsePart(sub)); } else break; }
  return { bs, dataOff: baseOff + hSize + mSize + sigSize, parts };
}

function runCmd(cmd, args, input) {
  return new Promise((resolve, reject) => {
    const child = execFile(cmd, args, { maxBuffer: 256 * 1024 * 1024, encoding: "buffer" }, (err, stdout) => { if (err) reject(err); else resolve(stdout); });
    child.stdin.end(input);
  });
}

async function extractAllWithProgress(url, partitions, folderPath, taskId) {
  const t0 = Date.now();
  if (url.toLowerCase().endsWith(".tgz") || url.toLowerCase().endsWith(".tar.gz")) {
    const total = await getSize(url).catch(() => 0);
    const res = await fetch(url, { headers: { "User-Agent": "XiaomiRomTool/4.7" } });
    if (!res.ok || !res.body) throw new Error("Fastboot .tgz stream failed: HTTP " + res.status);
    const wanted = new Set(partitions.map((n) => n.toLowerCase() + ".img"));
    const savedFiles = [], gunzip = zlib.createGunzip(), reader = res.body.getReader();
    let buffer = Buffer.alloc(0), cur = null, rem = 0, pad = 0, loaded = 0;
    const processChunk = (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      while (true) {
        if (cur) {
          if (!buffer.length) break;
          const take = Math.min(rem, buffer.length);
          if (cur.ws) cur.ws.write(buffer.subarray(0, take));
          buffer = buffer.subarray(take); rem -= take;
          if (rem === 0) { if (cur.ws) { cur.ws.end(); savedFiles.push({ name: cur.base, size: formatExactSize(cur.size), verified: true }); } cur = null; }
          continue;
        }
        if (pad > 0) { if (buffer.length < pad) { pad -= buffer.length; buffer = Buffer.alloc(0); break; } buffer = buffer.subarray(pad); pad = 0; }
        if (buffer.length < 512) break;
        const hdr = buffer.subarray(0, 512); buffer = buffer.subarray(512);
        if (hdr.every((b) => b === 0)) break;
        const rawName = hdr.subarray(0, 100).toString("utf8").replace(/\0.*$/, "");
        const sizeStr = hdr.subarray(124, 136).toString("utf8").replace(/\0.*$/, "").trim();
        const fSize = parseInt(sizeStr || "0", 8) || 0, base = rawName.split("/").pop().toLowerCase();
        rem = fSize; pad = (512 - (fSize % 512)) % 512;
        if (fSize > 0) cur = { base, size: fSize, ws: wanted.has(base) ? fs.createWriteStream(path.join(folderPath, base)) : null };
      }
    };
    await new Promise((resolve, reject) => {
      gunzip.on("data", (d) => { processChunk(d); if (savedFiles.length >= wanted.size) { reader.cancel().catch(() => {}); gunzip.destroy(); resolve(); } });
      gunzip.on("end", resolve);
      gunzip.on("error", (err) => (savedFiles.length >= wanted.size ? resolve() : reject(err)));
      (async () => {
        try {
          while (true) {
            const { done, value } = await reader.read(); if (done) { gunzip.end(); break; }
            if (savedFiles.length >= wanted.size) break;
            loaded += value.length;
            const sec = Math.max(0.1, (Date.now() - t0) / 1000);
            dlTasks.set(taskId, { id: taskId, filename: partitions.length + " Boot Images (.tgz)", status: "downloading", folderPath, percent: total ? Math.min(99.9, Number(((loaded / total) * 100).toFixed(1))) : 50, downloadedMB: (loaded / 1048576).toFixed(1), totalLabel: total ? (total / 1073741824).toFixed(2) + " GiB" : "Stream", speedMBs: (loaded / 1048576 / sec).toFixed(2) });
            gunzip.write(Buffer.from(value));
          }
        } catch (e) { if (savedFiles.length >= wanted.size) resolve(); else reject(e); }
      })();
    });
    dlTasks.set(taskId, { id: taskId, filename: savedFiles.length + " Boot Images", status: "done", percent: 100, folderPath, savedFiles, elapsedSec: Math.max(0.1, (Date.now() - t0) / 1000).toFixed(2), speedMBs: "10x" });
    return;
  }

  // If background prewarm is already running, relay its live progress & await it!
  if (prewarmTasks.has(url)) {
    const relay = setInterval(() => {
      const p = prewarmProgress.get(url);
      if (p) dlTasks.set(taskId, { id: taskId, filename: partitions.length + " Boot Images", status: "downloading", folderPath, ...p });
    }, 200);
    try { await prewarmTasks.get(url); } finally { clearInterval(relay); }
  }

  const cachedMap = prewarmCache.get(url);
  const savedFiles = [];
  if (cachedMap && partitions.every((n) => cachedMap.has(n.toLowerCase()))) {
    for (const partName of partitions) {
      const buf = cachedMap.get(partName.toLowerCase());
      fs.writeFileSync(path.join(folderPath, partName + ".img"), buf);
      savedFiles.push({ name: partName + ".img", size: formatExactSize(buf.length), verified: verifyImgBuffer(partName + ".img", buf) });
    }
    dlTasks.set(taskId, { id: taskId, filename: savedFiles.length + " Boot Images", status: "done", percent: 100, folderPath, savedFiles, elapsedSec: Math.max(0.05, (Date.now() - t0) / 1000).toFixed(2), speedMBs: "0s Instant" });
    return;
  }

  // Fallback: direct 8-connection extraction if not in prewarmCache
  const { entries } = await readZipDir(url);
  const pe = entries.find((e) => e.name === "payload.bin" || e.name.endsWith("/payload.bin"));
  if (pe) {
    const parsed = await parsePayload(url, await entryOffset(url, pe));
    await prewarmBootPartitions(url, parsed, partitions);
    const map = prewarmCache.get(url);
    for (const partName of partitions) {
      const buf = map.get(partName.toLowerCase());
      if (!buf) continue;
      fs.writeFileSync(path.join(folderPath, partName + ".img"), buf);
      savedFiles.push({ name: partName + ".img", size: formatExactSize(buf.length), verified: verifyImgBuffer(partName + ".img", buf) });
    }
  } else {
    for (const partName of partitions) {
      const e = entries.find((x) => x.name.split("/").pop().toLowerCase() === partName.toLowerCase() + ".img");
      if (!e) continue;
      const off = await entryOffset(url, e), raw = await fetchRange(url, off, off + e.cSize - 1);
      const buf = e.method === 8 ? zlib.inflateRawSync(raw) : raw;
      fs.writeFileSync(path.join(folderPath, partName + ".img"), buf);
      savedFiles.push({ name: partName + ".img", size: formatExactSize(buf.length), verified: verifyImgBuffer(partName + ".img", buf) });
    }
  }
  dlTasks.set(taskId, { id: taskId, filename: savedFiles.length + " Boot Images", status: "done", percent: 100, folderPath, savedFiles, elapsedSec: Math.max(0.05, (Date.now() - t0) / 1000).toFixed(2), speedMBs: "10x" });
}

async function resolveRomUrl(u) {
  if (/\.(zip|tgz|tar\.gz)$/i.test(u)) return u;
  if (u.toLowerCase().includes("xmfirmwareupdater.com")) {
    const r = await fetch(u); const h = await r.text();
    const zm = h.match(/https?:\/\/(?:bigota|bn|cdnorg|ultimateota)\.d\.miui\.com\/[^"'\s<>]+\.zip/i);
    if (zm) return toFast(zm[0]);
    const tm = h.match(/https?:\/\/(?:bigota|bn|cdnorg|ultimateota)\.d\.miui\.com\/[^"'\s<>]+\.tgz/i);
    if (tm) return toFast(tm[0]);
  }
  return u;
}


const BOOT_SET = new Set(["boot", "init_boot", "vendor_boot", "dtbo", "vbmeta", "vbmeta_system", "vbmeta_vendor", "recovery", "lk"]);
module.exports = {
  getAllModels, getRoms, getRegion, toFast, baseCode, stripRegion, osMatch,
  queryArchive, queryLiveXiaomi, readZipDir, entryOffset, parsePayload,
  prewarmBootPartitions, extractAllWithProgress, resolveRomUrl, formatExactSize,
  getDownloadBaseDir, BOOT_SET, MODEL_MAP, dlTasks, dlAborts
};
