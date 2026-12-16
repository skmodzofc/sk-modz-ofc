"use client";

import { useCallback, useEffect, useState } from "react";
import { UserCog, UserPlus, Save, Trash2 } from "lucide-react";
import { api, inputCls, btnPrimary, cardCls } from "./shared";

type UserRow = {
  id: number;
  name: string;
  email: string;
  role: string;
  adminPerms?: string[];
};

const ALL_PERMS = [
  { id: "overview", label: "Overview" },
  { id: "products", label: "Marketplace" },
  { id: "filesetup", label: "File & Setup" },
  { id: "tempmail", label: "Temp Mail" },
  { id: "stock", label: "Stock" },
  { id: "orders", label: "Orders" },
  { id: "coupons", label: "Coupons" },
  { id: "users", label: "Users" },
  { id: "footer", label: "Social Links" },
  { id: "content", label: "Banners" },
  { id: "settings", label: "API Settings" },
];

export default function SubAdminsTab() {
  const [subs, setSubs] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchEmail, setSearchEmail] = useState("");
  const [addErr, setAddErr] = useState("");
  const [adding, setAdding] = useState(false);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [msgs, setMsgs] = useState<Record<number, string>>({});

  const load = useCallback(() => {
    setLoading(true);
    api<{ users: UserRow[] }>("/api/admin/users")
      .then((d) => setSubs((d.users || []).filter((u) => u.role === "SUBADMIN")))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addByEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = searchEmail.trim().toLowerCase();
    if (!clean) return;
    setAdding(true);
    setAddErr("");
    try {
      const d = await api<{ users: UserRow[] }>(`/api/admin/users?q=${encodeURIComponent(clean)}`);
      const found = (d.users || []).find((u) => u.email.toLowerCase() === clean);
      if (!found) {
        setAddErr("এই ইমেইলে কোনো রেজিস্টার্ড ইউজার পাওয়া যায়নি।");
        return;
      }
      if (found.role === "ADMIN" || found.email.toLowerCase() === "mdshakibkhan293@gmail.com") {
        setAddErr("এটি Main Owner অ্যাকাউন্ট।");
        return;
      }
      const initPerms = found.adminPerms?.length ? found.adminPerms : ["overview"];
      await api("/api/admin/users", {
        method: "PATCH",
        body: { userId: found.id, enable: true, adminPerms: initPerms },
      });
      setSearchEmail("");
      setSubs((prev) => {
        const exists = prev.some((x) => x.id === found.id);
        return exists ? prev : [{ ...found, role: "SUBADMIN", adminPerms: initPerms }, ...prev];
      });
    } catch (err) {
      setAddErr(err instanceof Error ? err.message : "Failed to add user.");
    } finally {
      setAdding(false);
    }
  };

  const togglePerm = (id: number, permId: string) => {
    setSubs((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        const cur = u.adminPerms || [];
        const next = cur.includes(permId) ? cur.filter((x) => x !== permId) : [...cur, permId];
        return { ...u, adminPerms: next };
      })
    );
  };

  const savePerms = async (u: UserRow) => {
    setSavingId(u.id);
    setMsgs((p) => ({ ...p, [u.id]: "" }));
    try {
      const perms = u.adminPerms || [];
      await api("/api/admin/users", {
        method: "PATCH",
        body: { userId: u.id, enable: perms.length > 0, adminPerms: perms },
      });
      if (perms.length === 0) {
        setSubs((prev) => prev.filter((x) => x.id !== u.id));
      } else {
        setMsgs((p) => ({ ...p, [u.id]: "Saved ✔" }));
      }
    } finally {
      setSavingId(null);
    }
  };

  const removeSub = async (u: UserRow) => {
    if (!confirm(`Remove Sub-Admin access for ${u.email}?`)) return;
    setSavingId(u.id);
    try {
      await api("/api/admin/users", {
        method: "PATCH",
        body: { userId: u.id, enable: false, adminPerms: [] },
      });
      setSubs((prev) => prev.filter((x) => x.id !== u.id));
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={addByEmail} className={cardCls}>
        <h3 className="flex items-center gap-2 font-extrabold">
          <UserCog className="h-5 w-5 text-magenta" />
          Sub-Admin Access
        </h3>
        <p className="mt-1 text-xs text-muted">
          Add a user&apos;s Gmail below, check the sections you want to allow, and press Save Permissions.
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
            placeholder="Enter user Gmail to add (e.g. user@gmail.com)"
            required
            className={inputCls}
          />
          <button
            type="submit"
            disabled={adding}
            className={`${btnPrimary} inline-flex shrink-0 items-center justify-center gap-1.5 px-5 py-2.5 text-xs`}
          >
            <UserPlus className="h-4 w-4" />
            {adding ? "Searching..." : "Add Email"}
          </button>
        </div>
        {addErr && <p className="mt-2 text-xs font-semibold text-rose-600">{addErr}</p>}
      </form>

      {loading ? (
        <p className="text-sm text-muted">Loading...</p>
      ) : subs.length === 0 ? (
        <div className={cardCls}>
          <p className="text-center text-xs text-muted py-4">
            এখনো কোনো Sub-Admin অ্যাড করা হয়নি। উপরের বক্সে Gmail দিয়ে Add Email চাপুন।
          </p>
        </div>
      ) : (
        subs.map((u) => {
          const curPerms = u.adminPerms || [];
          return (
            <div key={u.id} className={cardCls}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-extrabold text-ink">{u.name}</p>
                  <p className="truncate font-mono text-xs text-muted">{u.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void removeSub(u)}
                  disabled={savingId === u.id}
                  className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {ALL_PERMS.map((p) => {
                  const on = curPerms.includes(p.id);
                  return (
                    <label
                      key={p.id}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        on
                          ? "border-magenta/40 bg-[#fbe7f8] text-magenta"
                          : "border-line bg-lav-soft text-ink-soft"
                      }`}
                    >
                      <span>{p.label}</span>
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => togglePerm(u.id, p.id)}
                        className="h-4 w-4 accent-fuchsia-600"
                      />
                    </label>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => void savePerms(u)}
                  disabled={savingId === u.id}
                  className={`${btnPrimary} inline-flex items-center gap-1.5 px-5 py-2 text-xs`}
                >
                  <Save className="h-3.5 w-3.5" />
                  {savingId === u.id ? "Saving..." : "Save Permissions"}
                </button>
                {msgs[u.id] && (
                  <span className="text-xs font-semibold text-emerald-600">{msgs[u.id]}</span>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
