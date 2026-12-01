"use client";

import { useEffect, useState } from "react";
import { Trash2, Plus, Save, Lock } from "lucide-react";
import { api, cardCls } from "./shared";
import type { FooterColumnItem } from "@/lib/footer";

type AdminDrawerLink = { label: string; url: string };

const ICONS = [
  { value: "send", label: "Telegram" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "discord", label: "Discord" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "folder", label: "Folder / Files" },
  { value: "badge", label: "Verified / Proof" },
  { value: "users", label: "Group / VIP" },
  { value: "wrench", label: "Setup / Tools" },
  { value: "user", label: "User / Contact" },
  { value: "link", label: "Generic Link" },
];

export default function FooterTab() {
  const [columns, setColumns] = useState<FooterColumnItem[]>([]);
  const [sectionIdx, setSectionIdx] = useState(0);
  const [title, setTitle] = useState("");
  const [sub, setSub] = useState("");
  const [url, setUrl] = useState("https://");
  const [icon, setIcon] = useState("send");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);

  const [drawerLinks, setDrawerLinks] = useState<AdminDrawerLink[]>([]);
  const [newDrawerLabel, setNewDrawerLabel] = useState("");
  const [newDrawerUrl, setNewDrawerUrl] = useState("https://");
  const [drawerMsg, setDrawerMsg] = useState("");

  useEffect(() => {
    api<{ columns: FooterColumnItem[] }>("/api/admin/footer")
      .then((d) => setColumns(d.columns))
      .catch((e) => setErr(e.message));
    api<{ links: AdminDrawerLink[] }>("/api/admin/drawer-links")
      .then((d) => setDrawerLinks(d.links))
      .catch(() => {});
  }, []);

  const saveDrawerLinks = async (next: AdminDrawerLink[]) => {
    setSaving(true);
    setDrawerMsg("");
    setErr("");
    try {
      await api("/api/admin/drawer-links", {
        method: "PUT",
        body: { links: next },
      });
      setDrawerLinks(next);
      setDrawerMsg("Private menu links saved!");
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const addDrawerLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDrawerLabel.trim()) return;
    const next = [
      ...drawerLinks,
      { label: newDrawerLabel.trim(), url: newDrawerUrl.trim() || "#" },
    ];
    await saveDrawerLinks(next);
    setNewDrawerLabel("");
    setNewDrawerUrl("https://");
  };

  const saveAll = async (next: FooterColumnItem[]) => {
    setSaving(true);
    setErr("");
    setMsg("");
    try {
      await api("/api/admin/footer", {
        method: "PUT",
        body: { columns: next },
      });
      setColumns(next);
      setMsg("Saved! Website buttons updated.");
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const addButton = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || columns.length === 0) return;
    const next = columns.map((c, idx) =>
      idx === sectionIdx
        ? {
            ...c,
            links: [
              ...c.links,
              {
                title: title.trim(),
                sub: sub.trim(),
                url: url.trim() || "#",
                icon,
              },
            ],
          }
        : c
    );
    await saveAll(next);
    setTitle("");
    setSub("");
    setUrl("https://");
  };

  const updateField = (
    cIdx: number,
    lIdx: number,
    key: "title" | "sub" | "url" | "icon",
    val: string
  ) => {
    setColumns((prev) =>
      prev.map((c, ci) =>
        ci === cIdx
          ? {
              ...c,
              links: c.links.map((l, li) => (li === lIdx ? { ...l, [key]: val } : l)),
            }
          : c
      )
    );
  };

  const removeButton = async (cIdx: number, lIdx: number) => {
    const next = columns.map((c, ci) =>
      ci === cIdx ? { ...c, links: c.links.filter((_, li) => li !== lIdx) } : c
    );
    await saveAll(next);
  };

  return (
    <div className="space-y-6">
      <div className={cardCls}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 font-extrabold">
              <Lock className="h-4 w-4 text-magenta" />
              Private Admin Menu Links (Only Admin Sees)
            </h3>
            <p className="text-xs text-muted">
              Appears under Admin Panel in the menu drawer only for your Admin account.
            </p>
          </div>
          <button
            type="button"
            onClick={() => saveDrawerLinks(drawerLinks)}
            disabled={saving}
            className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
          >
            <Save className="h-3.5 w-3.5" />
            Save Private Links
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {drawerLinks.map((dl, idx) => (
            <div
              key={idx}
              className="grid items-center gap-2 rounded-2xl border border-line p-3 sm:grid-cols-12"
            >
              <input
                value={dl.label}
                onChange={(e) =>
                  setDrawerLinks((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item))
                  )
                }
                placeholder="Button Name (e.g. Tools Site)"
                className="rounded-xl border border-line px-3 py-1.5 text-xs font-bold outline-none focus:border-magenta sm:col-span-4"
              />
              <input
                value={dl.url}
                onChange={(e) =>
                  setDrawerLinks((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, url: e.target.value } : item))
                  )
                }
                placeholder="https://your-tools-site.com"
                className="rounded-xl border border-line px-3 py-1.5 text-xs outline-none focus:border-magenta sm:col-span-7"
              />
              <button
                type="button"
                onClick={() => saveDrawerLinks(drawerLinks.filter((_, i) => i !== idx))}
                className="grid h-8 w-8 place-items-center rounded-xl text-rose-500 hover:bg-rose-50 sm:col-span-1"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={addDrawerLink} className="mt-4 grid gap-2 sm:grid-cols-12">
          <input
            value={newDrawerLabel}
            onChange={(e) => setNewDrawerLabel(e.target.value)}
            placeholder="New Button Name"
            className="rounded-xl border border-line px-3 py-2 text-xs font-bold outline-none focus:border-magenta sm:col-span-4"
          />
          <input
            value={newDrawerUrl}
            onChange={(e) => setNewDrawerUrl(e.target.value)}
            placeholder="https://..."
            className="rounded-xl border border-line px-3 py-2 text-xs outline-none focus:border-magenta sm:col-span-6"
          />
          <button
            type="submit"
            disabled={saving}
            className="btn-gradient inline-flex items-center justify-center gap-1 rounded-xl px-4 py-2 text-xs font-bold sm:col-span-2"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </form>
        {drawerMsg && <p className="mt-2 text-xs font-semibold text-online">{drawerMsg}</p>}
      </div>

      <form onSubmit={addButton} className={cardCls}>
        <h3 className="font-extrabold">Add New Footer Button (Public)</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <select
            value={sectionIdx}
            onChange={(e) => setSectionIdx(Number(e.target.value))}
            className="rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-magenta"
          >
            {columns.map((c, idx) => (
              <option key={c.heading} value={idx}>
                {c.heading}
              </option>
            ))}
          </select>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Button Title"
            required
            className="rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-magenta"
          />
          <input
            value={sub}
            onChange={(e) => setSub(e.target.value)}
            placeholder="Subtitle (optional)"
            className="rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-magenta"
          />
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Link URL (https://...)"
            className="rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-magenta"
          />
          <select
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            className="rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-magenta"
          >
            {ICONS.map((ic) => (
              <option key={ic.value} value={ic.value}>
                {ic.label}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="btn-gradient mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold"
        >
          <Plus className="h-4 w-4" />
          Add Button
        </button>
      </form>

      {err && <p className="text-sm font-semibold text-rose-600">{err}</p>}
      {msg && <p className="text-sm font-semibold text-online">{msg}</p>}

      {columns.map((col, cIdx) => (
        <div key={col.heading} className={cardCls}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-extrabold tracking-widest text-magenta">
              {col.heading}
            </h3>
            <button
              onClick={() => saveAll(columns)}
              disabled={saving}
              className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
          <div className="space-y-3">
            {col.links.map((link, lIdx) => (
              <div
                key={lIdx}
                className="grid items-center gap-2 rounded-2xl border border-line p-3 sm:grid-cols-12"
              >
                <input
                  value={link.title}
                  onChange={(e) => updateField(cIdx, lIdx, "title", e.target.value)}
                  placeholder="Title"
                  className="rounded-xl border border-line px-3 py-1.5 text-xs font-bold outline-none focus:border-magenta sm:col-span-3"
                />
                <input
                  value={link.sub ?? ""}
                  onChange={(e) => updateField(cIdx, lIdx, "sub", e.target.value)}
                  placeholder="Subtitle"
                  className="rounded-xl border border-line px-3 py-1.5 text-xs outline-none focus:border-magenta sm:col-span-3"
                />
                <input
                  value={link.url ?? "#"}
                  onChange={(e) => updateField(cIdx, lIdx, "url", e.target.value)}
                  placeholder="https://..."
                  className="rounded-xl border border-line px-3 py-1.5 text-xs outline-none focus:border-magenta sm:col-span-3"
                />
                <select
                  value={link.icon}
                  onChange={(e) => updateField(cIdx, lIdx, "icon", e.target.value)}
                  className="rounded-xl border border-line px-2 py-1.5 text-xs outline-none focus:border-magenta sm:col-span-2"
                >
                  {ICONS.map((ic) => (
                    <option key={ic.value} value={ic.value}>
                      {ic.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => removeButton(cIdx, lIdx)}
                  className="grid h-8 w-8 place-items-center rounded-xl text-rose-500 hover:bg-rose-50 sm:col-span-1"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
