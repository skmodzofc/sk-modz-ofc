"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { api, inputCls, labelCls, btnPrimary, btnGhost, cardCls } from "./shared";

type Buyer = { name: string; orders: number; spent: number };
type Tutorial = {
  id?: number; name: string; description: string;
  image: string; videoUrl: string; downloads: string;
};

function TopBuyersEditor() {
  const [buyers, setBuyers] = useState<Buyer[]>([]);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api<{ buyers: Buyer[] }>("/api/admin/topbuyers").then((d) => setBuyers(d.buyers));
  }, []);
  const save = async () => {
    const d = await api<{ buyers: Buyer[] }>("/api/admin/topbuyers", {
      method: "PUT",
      body: { buyers },
    });
    setBuyers(d.buyers);
    setMsg("Saved ✔");
  };
  return (
    <div className={cardCls}>
      <h3 className="font-extrabold">Top Buyers (homepage)</h3>
      <div className="mt-3 space-y-2">
        {buyers.map((b, i) => (
          <div key={i} className="grid grid-cols-[1fr_110px_130px_auto] items-end gap-2">
            <div>
              <label className={labelCls}>NAME</label>
              <input className={inputCls} value={b.name} onChange={(e) => setBuyers((bs) => bs.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
            </div>
            <div>
              <label className={labelCls}>ORDERS</label>
              <input className={inputCls} type="number" value={b.orders} onChange={(e) => setBuyers((bs) => bs.map((x, j) => (j === i ? { ...x, orders: Number(e.target.value) } : x)))} />
            </div>
            <div>
              <label className={labelCls}>TOTAL SPENT ৳</label>
              <input className={inputCls} type="number" value={b.spent} onChange={(e) => setBuyers((bs) => bs.map((x, j) => (j === i ? { ...x, spent: Number(e.target.value) } : x)))} />
            </div>
            <button onClick={() => setBuyers((bs) => bs.filter((_, j) => j !== i))} className="mb-1 grid h-9 w-9 place-items-center rounded-full bg-rose-100 text-rose-500" aria-label="Remove">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button onClick={() => setBuyers((bs) => [...bs, { name: "", orders: 0, spent: 0 }])} className={btnGhost}>+ Add buyer</button>
        <button onClick={save} className={btnPrimary}>Save Top Buyers</button>
        {msg && <span className="text-sm font-semibold text-emerald-600">{msg}</span>}
      </div>
    </div>
  );
}

function TutorialEditor({ t, onChanged }: { t: Tutorial; onChanged: () => void }) {
  const [form, setForm] = useState<Tutorial>(t);
  const [msg, setMsg] = useState("");
  const set = (patch: Partial<Tutorial>) => setForm((f) => ({ ...f, ...patch }));
  const save = async () => {
    if (form.id) {
      await api(`/api/admin/tutorials/${form.id}`, { method: "PUT", body: form });
    } else {
      await api("/api/admin/tutorials", { method: "POST", body: form });
    }
    setMsg("Saved ✔");
    onChanged();
  };
  const remove = async () => {
    if (!form.id || !confirm(`Delete tutorial "${form.name}"?`)) return;
    await api(`/api/admin/tutorials/${form.id}`, { method: "DELETE" });
    onChanged();
  };
  return (
    <div className={`${cardCls} mt-4`}>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelCls}>NAME</label>
          <input className={inputCls} value={form.name} onChange={(e) => set({ name: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>VIDEO URL</label>
          <input className={inputCls} value={form.videoUrl} onChange={(e) => set({ videoUrl: e.target.value })} placeholder="https://youtu.be/..." />
        </div>
        <div>
          <label className={labelCls}>IMAGE URL</label>
          <input className={inputCls} value={form.image} onChange={(e) => set({ image: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>DESCRIPTION</label>
          <input className={inputCls} value={form.description} onChange={(e) => set({ description: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>DOWNLOAD LINKS (JSON: [{`{"label":"...","url":"..."}`}])</label>
          <textarea className={`${inputCls} min-h-16 font-mono text-xs`} value={form.downloads} onChange={(e) => set({ downloads: e.target.value })} />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button onClick={save} className={btnPrimary}>Save</button>
        {form.id && (
          <button onClick={remove} className="rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600">Delete</button>
        )}
        {msg && <span className="text-sm font-semibold text-emerald-600">{msg}</span>}
      </div>
    </div>
  );
}

export default function ContentTab() {
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const load = () =>
    api<{ tutorials: Tutorial[] }>("/api/admin/tutorials").then((d) => setTutorials(d.tutorials));
  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <TopBuyersEditor />
      <h3 className="mb-1 mt-8 font-extrabold">Tutorials</h3>
      {tutorials.map((t) => (
        <TutorialEditor key={t.id} t={t} onChanged={load} />
      ))}
      <TutorialEditor
        key={`new-${tutorials.length}`}
        t={{ name: "", description: "", image: "", videoUrl: "", downloads: "[]" }}
        onChanged={load}
      />
    </div>
  );
}
