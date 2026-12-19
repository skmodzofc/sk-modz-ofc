// @ts-nocheck
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import zlib from "zlib";

export const dynamic = "force-dynamic";

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[n] = c >>> 0;
}
function crc32Chunk(c: number, buf: Buffer) {
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return c;
}
function createZipStream(folderName: string, filePaths: string[]) {
  const entries = filePaths.map((fp) => {
    const raw = fs.readFileSync(fp);
    let crc = 0xffffffff;
    for (let i = 0; i < raw.length; i++) crc = CRC_TABLE[(crc ^ raw[i]) & 0xff] ^ (crc >>> 8);
    crc = (crc ^ 0xffffffff) >>> 0;
    const comp = zlib.deflateRawSync(raw, { level: 1 });
    const useDeflate = comp.length < raw.length;
    const data = useDeflate ? comp : raw;
    return { name: path.basename(fp), method: useDeflate ? 8 : 0, crc, rawSize: raw.length, compSize: data.length, data };
  });
  let totalSize = 22;
  for (const f of entries) {
    const nLen = Buffer.byteLength(`${folderName}/${f.name}`, "utf8");
    totalSize += 30 + nLen + f.compSize + 46 + nLen;
  }
  const stream = new ReadableStream({
    start(controller) {
      const centralParts: Buffer[] = [];
      let offset = 0;
      for (const f of entries) {
        const nameBuf = Buffer.from(`${folderName}/${f.name}`, "utf8");
        const lfh = Buffer.alloc(30);
        lfh.writeUInt32LE(0x04034b50, 0);
        lfh.writeUInt16LE(20, 4);
        lfh.writeUInt16LE(0x0800, 6);
        lfh.writeUInt16LE(f.method, 8);
        lfh.writeUInt32LE(f.crc, 14);
        lfh.writeUInt32LE(f.compSize, 18);
        lfh.writeUInt32LE(f.rawSize, 22);
        lfh.writeUInt16LE(nameBuf.length, 26);
        controller.enqueue(lfh);
        controller.enqueue(nameBuf);
        for (let p = 0; p < f.data.length; p += 524288) {
          controller.enqueue(f.data.subarray(p, p + 524288));
        }
        const cdh = Buffer.alloc(46);
        cdh.writeUInt32LE(0x02014b50, 0);
        cdh.writeUInt16LE(20, 4);
        cdh.writeUInt16LE(20, 6);
        cdh.writeUInt16LE(0x0800, 8);
        cdh.writeUInt16LE(f.method, 10);
        cdh.writeUInt32LE(f.crc, 16);
        cdh.writeUInt32LE(f.compSize, 20);
        cdh.writeUInt32LE(f.rawSize, 24);
        cdh.writeUInt16LE(nameBuf.length, 28);
        cdh.writeUInt32LE(offset, 42);
        centralParts.push(cdh, nameBuf);
        offset += 30 + nameBuf.length + f.compSize;
        f.data = Buffer.alloc(0);
      }
      const cdBuf = Buffer.concat(centralParts);
      const eocd = Buffer.alloc(22);
      eocd.writeUInt32LE(0x06054b50, 0);
      eocd.writeUInt16LE(entries.length, 8);
      eocd.writeUInt16LE(entries.length, 10);
      eocd.writeUInt32LE(cdBuf.length, 12);
      eocd.writeUInt32LE(offset, 16);
      controller.enqueue(cdBuf);
      controller.enqueue(eocd);
      controller.close();
    },
  });
  return { stream, totalSize };
}

function getEng() {
  return require("@/lib/xiaomi/engine.js");
}

export async function GET(req: Request, context: { params: Promise<{ slug: string[] }> }) {
  try {
    const { slug } = await context.params;
    const action = (slug || []).join("/");
    const u = new URL(req.url);
    const eng = getEng();

    if (action === "models") {
      return NextResponse.json({ models: await eng.getAllModels() });
    }

    if (action === "latest") {
      const roms = await eng.getRoms();
      const sorted = [...roms]
        .sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime())
        .slice(0, 15)
        .map((r) => ({
          device: r.device, codename: r.codename, region: eng.getRegion(r.codename, r.version),
          version: r.version, android: r.android, method: r.method, size: r.size, date: r.date,
          link: eng.toFast(r.link),
        }));
      return NextResponse.json({ latest: sorted });
    }

    if (action === "fastboot") {
      const rawModel = (u.searchParams.get("model") || "").trim();
      const rawOs = (u.searchParams.get("os") || "latest").trim();
      const roms = await eng.getRoms();
      const mapped = eng.MODEL_MAP[rawModel.toUpperCase()] || null;
      const osCode = (rawOs.toUpperCase().match(/\.([A-Z])([A-Z]{2})([A-Z]{2})[A-Z]{2}/) || [])[2] || null;

      let code = mapped ? mapped.codename.toLowerCase() : null;
      if (!code && osCode) {
        const rx = new RegExp("\\.[A-Z]" + osCode + "[A-Z]{4}", "i");
        const m = roms.find((r) => rx.test(r.version || ""));
        if (m) code = eng.baseCode(m.codename);
      }
      const qLower = (mapped ? mapped.name : rawModel).toLowerCase();
      if (!code && qLower) {
        const m = roms.find((r) => String(r.device || "").split("/").some((p) => eng.stripRegion(p) === qLower));
        if (m) code = eng.baseCode(m.codename);
      }

      let matches = roms.filter((r) => code ? eng.baseCode(r.codename) === code : eng.baseCode(r.codename) === qLower || (r.device || "").toLowerCase().includes(qLower));
      matches.sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());

      const allItems = matches.slice(0, 80).map((r) => ({
        device: r.device, codename: r.codename, region: eng.getRegion(r.codename, r.version), version: r.version,
        android: r.android, branch: r.branch, method: r.method, size: r.size, date: r.date, link: eng.toFast(r.link),
      }));

      let normOs = rawOs.trim().toUpperCase().replace(/[()]/g, ".").replace(/\.{2,}/g, ".").replace(/\.$/, "").replace(/\.[A-Z]\d{2}$/, "");
      if (/^\d+\.\d+/.test(normOs) && !normOs.startsWith("OS") && !normOs.startsWith("V")) {
        const major = parseInt(normOs.split(".")[0], 10);
        normOs = (major >= 10 ? "V" : "OS") + normOs;
      }
      const isSpecificOs = normOs && !["LATEST", "CURRENT", "ALL"].includes(normOs);

      let exactArch = [];
      const exactFromIndex = isSpecificOs ? allItems.filter((r) => eng.osMatch(r.version, normOs)) : [];
      if (isSpecificOs && exactFromIndex.length === 0) {
        exactArch = await eng.queryArchive(code || qLower || "xiaomi", normOs);
        exactArch.forEach((a) => { if (mapped) a.device = mapped.name; else if (!a.device && matches[0]) a.device = matches[0].device; });
      }

      const groupMap = new Map();
      const addItem = (item, priority = 0) => {
        const key = `${item.version}__${item.region}`;
        if (!groupMap.has(key)) groupMap.set(key, { version: item.version, region: item.region, device: item.device, codename: eng.baseCode(item.codename), android: item.android, date: item.date, priority, fastboot: null, recovery: null });
        const g = groupMap.get(key);
        if (priority > g.priority) g.priority = priority;
        if (String(item.method).toLowerCase() === "fastboot" && !g.fastboot) g.fastboot = item;
        if (String(item.method).toLowerCase() === "recovery" && !g.recovery) g.recovery = item;
      };

      if (isSpecificOs && (exactArch.length > 0 || exactFromIndex.length > 0)) {
        exactArch.forEach((a) => addItem(a, 100));
        exactFromIndex.forEach((item) => addItem(item, 90));
      } else {
        allItems.forEach((item) => addItem(item, 20));
        if (code) {
          const regs = ["dc", "global", "eea", "in", "cn", "id", "ru"];
          const lives = await Promise.all(regs.map((rg) => rg === "dc" ? eng.queryLiveXiaomi(code + "_dc", "global") : eng.queryLiveXiaomi(code, rg)));
          lives.filter(Boolean).forEach((live) => addItem(live, 50));
        }
      }

      const targetReg = normOs ? eng.getRegion("", normOs) : "";
      const groups = Array.from(groupMap.values()).sort((a, b) => {
        const aReg = (targetReg && a.region === targetReg) ? 1 : 0;
        const bReg = (targetReg && b.region === targetReg) ? 1 : 0;
        if (b.priority !== a.priority) return b.priority - a.priority;
        if (bReg !== aReg) return bReg - aReg;
        return new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime();
      });

      await Promise.all(groups.slice(0, 4).map(async (g) => {
        if ((!g.fastboot || !g.recovery) && g.codename && g.version) {
          const arch = await eng.queryArchive(g.codename, g.version);
          arch.forEach((a) => {
            a.device = g.device;
            if (a.method === "Fastboot" && !g.fastboot) g.fastboot = a;
            if (a.method === "Recovery" && !g.recovery) g.recovery = a;
          });
        }
      }));

      return NextResponse.json({
        query: { model: rawModel || groups[0]?.device || "", resolvedDevice: mapped?.name || groups[0]?.device || null, codename: code || groups[0]?.codename || "", os: rawOs },
        exactMatch: isSpecificOs ? (exactArch.length > 0 || exactFromIndex.length > 0) : false,
        searchedOs: isSpecificOs ? normOs : '',
        archDebug: globalThis.__xmArchDebug || [],
        count: groups.length,
        groups,
      });
    }

    if (action === "download/status") {
      const id = u.searchParams.get("id") || "";
      return NextResponse.json(eng.dlTasks.get(id) || { status: "unknown" });
    }

    if (action === "zip") {
      const id = u.searchParams.get("id") || "";
      const task = eng.dlTasks.get(id);
      const baseDir = path.join(eng.getDownloadBaseDir(), path.basename(id));
      const folderPath = (task && task.folderPath && fs.existsSync(task.folderPath)) ? task.folderPath : (fs.existsSync(baseDir) ? baseDir : "");
      if (!folderPath) return NextResponse.json({ error: "Expired" }, { status: 404 });
      const label = (u.searchParams.get("label") || task?.label || "Xiaomi-Boot-Images").replace(/[<>:"/\\|?*]+/g, "").trim();
      const filePaths = fs.readdirSync(folderPath).filter((f) => f.endsWith(".img")).map((f) => path.join(folderPath, f));
      if (!filePaths.length) return NextResponse.json({ error: "No files" }, { status: 404 });
      const { stream, totalSize } = createZipStream(label, filePaths);
      return new Response(stream, {
        status: 200,
        headers: {
          "Content-Type": "application/zip",
          "Content-Disposition": `attachment; filename="${label}.zip"`,
          "Content-Length": String(totalSize),
        },
      });
    }

    if (action === "file") {
      const id = u.searchParams.get("id") || "";
      const name = path.basename(u.searchParams.get("name") || "");
      const baseDir = path.join(eng.getDownloadBaseDir(), path.basename(id));
      const task = eng.dlTasks.get(id);
      const folderPath = (task && task.folderPath && fs.existsSync(task.folderPath)) ? task.folderPath : baseDir;
      if (!folderPath || !name) return NextResponse.json({ error: "Not found" }, { status: 404 });
      const filePath = path.join(folderPath, name);
      if (!fs.existsSync(filePath)) return NextResponse.json({ error: "Expired" }, { status: 404 });
      const buf = fs.readFileSync(filePath);
      return new Response(buf, {
        status: 200,
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Disposition": `attachment; filename="${name}"`,
          "Content-Length": String(buf.length),
        },
      });
    }

    return NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Server error" }, { status: 500 });
  }
}

export async function POST(req: Request, context: { params: Promise<{ slug: string[] }> }) {
  try {
    const { slug } = await context.params;
    const action = (slug || []).join("/");
    const body = await req.json().catch(() => ({}));
    const eng = getEng();

    if (action === "extract/inspect") {
      let url = await eng.resolveRomUrl(String(body.url || "").trim());
      if (url.toLowerCase().endsWith(".tgz") || url.toLowerCase().endsWith(".tar.gz")) {
        const verMatch = url.match(/\/(OS[0-9.]+\.[A-Z]+|V[0-9.]+\.[A-Z]+)\//i);
        if (verMatch) {
          const roms = await eng.getRoms();
          const rec = roms.find((r) => (r.version || "").toUpperCase() === verMatch[1].toUpperCase() && (r.method || "").toLowerCase() === "recovery");
          if (rec) url = eng.toFast(rec.link);
          else {
            const devM = url.match(/\/([a-z0-9_]+?)_images_/i);
            if (devM) { const arch = await eng.queryArchive(eng.baseCode(devM[1]), verMatch[1]); const recA = arch.find((a) => a.method === "Recovery"); if (recA) url = recA.link; }
          }
        }
      }
      if (url.toLowerCase().endsWith(".tgz") || url.toLowerCase().endsWith(".tar.gz")) {
        return NextResponse.json({ mode: "tgz", url, partitions: ["boot", "init_boot", "vendor_boot", "dtbo", "vbmeta", "recovery"].map((n) => ({ name: n, filename: n + ".img", sizeFormatted: "Fastboot (.tgz)", isBootImage: true })) });
      }
      const { entries } = await eng.readZipDir(url);
      const pe = entries.find((e) => e.name === "payload.bin" || e.name.endsWith("/payload.bin"));
      if (pe) {
        const parsed = await eng.parsePayload(url, await eng.entryOffset(url, pe));
        const parts = parsed.parts.map((p) => ({ name: p.name, filename: p.name + ".img", sizeFormatted: eng.formatExactSize(p.sz || p.ops.reduce((a, o) => a + o.exts.reduce((s, e) => s + e.nb, 0), 0) * parsed.bs), isBootImage: eng.BOOT_SET.has(p.name) }))
          .sort((a, b) => (a.isBootImage === b.isBootImage ? a.name.localeCompare(b.name) : a.isBootImage ? -1 : 1));
        const bootNames = parts.filter((p) => p.isBootImage).map((p) => p.name);
        eng.prewarmBootPartitions(url, parsed, bootNames).catch(() => {});
        return NextResponse.json({ mode: "payload", url, partitions: parts });
      }
      const imgs = entries.filter((e) => e.name.toLowerCase().endsWith(".img")).map((e) => {
        const n = e.name.split("/").pop().replace(/\.img$/i, "");
        return { name: n, filename: n + ".img", sizeFormatted: eng.formatExactSize(e.uSize), isBootImage: eng.BOOT_SET.has(n.toLowerCase()) };
      });
      return NextResponse.json({ mode: "zip", url, partitions: imgs });
    }

    if (action === "extract/save") {
      const { url, partitions, device, version, codename } = body;
      const codeClean = String(codename || "").replace(/[<>:"/\\|?*]+/g, "").trim();
      const label = `${(device || "Xiaomi").replace(/[<>:"/\\|?*]+/g, "").trim()} - ${(version || "ROM").replace(/[<>:"/\\|?*]+/g, "").trim()}${codeClean ? ` (${codeClean})` : ""}`;
      const id = Date.now().toString(36);
      const folderPath = path.join(eng.getDownloadBaseDir(), id);
      fs.mkdirSync(folderPath, { recursive: true });
      eng.dlTasks.set(id, { id, label, filename: `${(partitions || []).length} Boot Images`, status: "downloading", percent: 1, downloadedMB: "0", totalLabel: "Preparing", speedMBs: "Fast", folderPath });
      eng.extractAllWithProgress(url, partitions || [], folderPath, id)
        .then(() => { const t = eng.dlTasks.get(id); if (t) { t.label = label; eng.dlTasks.set(id, t); } })
        .catch((err) => eng.dlTasks.set(id, { ...eng.dlTasks.get(id), status: "error", error: err.message }));
      setTimeout(() => { try { fs.rmSync(folderPath, { recursive: true, force: true }); eng.dlTasks.delete(id); } catch {} }, 3 * 60 * 1000);
      return NextResponse.json({ id, folderPath });
    }

    if (action === "download/speed" || action === "download/cancel") {
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Server error" }, { status: 500 });
  }
}
