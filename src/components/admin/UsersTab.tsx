"use client";

import { useCallback, useEffect, useState } from "react";
import { Search, Ban, Copy, Check, ShieldOff } from "lucide-react";
import { api, inputCls, btnGhost, cardCls, fmtDate } from "./shared";

type UserRow = {
  id: number;
  name: string;
  email: string;
  role: string;
  walletBalance: number;
  createdAt: string;
  _count: { orders: number };
};

type BannedRow = {
  id: number;
  email: string;
  createdAt: string;
};

function AdjustForm({ user, onDone }: { user: UserRow; onDone: () => void }) {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const apply = async () => {
    setBusy(true);
    setMsg("");
    try {
      const d = await api<{ balance: number }>(`/api/admin/users/${user.id}/adjust`, {
        method: "POST",
        body: { amount: Number(amount), note },
      });
      setMsg(`New balance: ৳${d.balance}`);
      setAmount("");
      onDone();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <span className="flex flex-wrap items-center gap-1.5">
      <input
        className="w-20 rounded-lg border border-line px-2 py-1.5 text-xs outline-none focus:border-magenta"
        type="number"
        placeholder="+/− ৳"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        className="w-32 rounded-lg border border-line px-2 py-1.5 text-xs outline-none focus:border-magenta"
        placeholder="Note (e.g. Binance deposit)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button onClick={apply} disabled={busy || !amount} className={btnGhost}>
        Apply
      </button>
      {msg && <span className="text-xs font-semibold text-emerald-600">{msg}</span>}
    </span>
  );
}

export default function UsersTab() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [banned, setBanned] = useState<BannedRow[]>([]);
  const [q, setQ] = useState("");
  const [banMsg, setBanMsg] = useState("");
  const [banErr, setBanErr] = useState("");
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const load = useCallback(() => {
    api<{ users: UserRow[]; banned: BannedRow[] }>(
      `/api/admin/users${q ? `?q=${encodeURIComponent(q)}` : ""}`
    )
      .then((d) => {
        setUsers(d.users);
        setBanned(d.banned || []);
      })
      .catch(() => null);
  }, [q]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const banEmail = async (emailToBan: string) => {
    setBanMsg("");
    setBanErr("");
    try {
      await api("/api/admin/users", {
        method: "POST",
        body: { email: emailToBan },
      });
      setBanMsg(`Banned: ${emailToBan}`);
      load();
    } catch (e) {
      setBanErr(e instanceof Error ? e.message : "Ban failed");
    }
  };

  const unbanEmail = async (emailToUnban: string) => {
    setBanMsg("");
    setBanErr("");
    try {
      await api("/api/admin/users", {
        method: "DELETE",
        body: { email: emailToUnban },
      });
      setBanMsg(`Unbanned: ${emailToUnban}`);
      load();
    } catch (e) {
      setBanErr(e instanceof Error ? e.message : "Unban failed");
    }
  };

  const copyGmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 1500);
    } catch {
      /* ignore */
    }
  };

  const bannedSet = new Set(banned.map((b) => b.email.toLowerCase()));
  const searchLooksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.trim());
  const quickBanTarget = searchLooksLikeEmail
    ? q.trim().toLowerCase()
    : users.length === 1 && users[0].role !== "ADMIN"
      ? users[0].email
      : "";

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              className={`${inputCls} rounded-full py-2.5 pl-10 pr-4`}
              placeholder="Search by name or email..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          {banMsg && <span className="text-xs font-bold text-emerald-600">{banMsg}</span>}
          {banErr && <span className="text-xs font-bold text-rose-600">{banErr}</span>}
        </div>

        <div className={`${cardCls} overflow-x-auto p-0`}>
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs text-muted">
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Balance</th>
                <th className="px-4 py-3">Orders</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Adjust wallet</th>
                <th className="px-4 py-3">Ban</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isBanned = bannedSet.has(u.email.toLowerCase());
                return (
                  <tr key={u.id} className="border-b border-line/60 last:border-0">
                    <td className="px-4 py-2.5 font-semibold">
                      <span className="flex items-center gap-1.5">
                        {u.name}
                        {isBanned && (
                          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-600">
                            BANNED
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-xs font-normal text-muted">
                        {u.role === "ADMIN" && (
                          <span title="Admin" className="inline-grid h-5 w-5 shrink-0 place-items-center rounded-md bg-gradient-to-br from-amber-400 via-fuchsia-500 to-violet-600 text-white shadow-sm ring-1 ring-amber-300/60">
                            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                              <path d="M5 16 3 7l5.5 4L12 5l3.5 6L21 7l-2 9H5Zm0 2h14v2H5v-2Z" />
                            </svg>
                          </span>
                        )}
                        <span>{u.email}</span>
                        <button
                          type="button"
                          onClick={() => copyGmail(u.email)}
                          title="Copy Gmail"
                          className="inline-flex items-center gap-0.5 rounded-md border border-line px-1.5 py-0.5 text-[10px] font-bold text-ink-soft hover:border-magenta hover:text-magenta"
                        >
                          {copiedEmail === u.email ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-500" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${u.role === "ADMIN" ? "bg-fuchsia-100 text-fuchsia-700" : "bg-slate-100 text-slate-600"}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-extrabold">৳{u.walletBalance.toLocaleString("en-US")}</td>
                    <td className="px-4 py-2.5">{(u._count?.orders ?? 0)}</td>
                    <td className="px-4 py-2.5 text-muted">{fmtDate(u.createdAt)}</td>
                    <td className="px-4 py-2.5"><AdjustForm user={u} onDone={load} /></td>
                    <td className="px-4 py-2.5">
                      {u.role === "ADMIN" ? (
                        <span className="text-xs text-muted">—</span>
                      ) : isBanned ? (
                        <button
                          type="button"
                          onClick={() => unbanEmail(u.email)}
                          className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-200"
                        >
                          Unban
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => banEmail(u.email)}
                          className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-600 hover:bg-rose-200"
                        >
                          Ban
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {users.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-6 text-center text-muted">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">
          Manual deposits (Binance/bKash sent directly): find the user, enter the amount with a note, and Apply — it appears in their wallet activity.
        </p>
      </div>

      <div className={cardCls}>
        <h3 className="flex items-center gap-2 font-extrabold">
          <ShieldOff className="h-4 w-4 text-rose-500" />
          Banned Gmail List ({banned.length})
        </h3>
        <p className="mt-1 text-xs text-muted">
          Banned emails cannot log in, register, or sign in with Google.
        </p>
        <div className="mt-3 space-y-2">
          {banned.map((b) => (
            <div
              key={b.id}
              className="flex items-center justify-between rounded-xl border border-line px-3.5 py-2 text-sm"
            >
              <div>
                <span className="font-mono text-xs font-bold">{b.email}</span>
                <span className="ml-2 text-[11px] text-muted">{fmtDate(b.createdAt)}</span>
              </div>
              <button
                type="button"
                onClick={() => unbanEmail(b.email)}
                className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-200"
              >
                Unban
              </button>
            </div>
          ))}
          {banned.length === 0 && (
            <p className="py-2 text-xs text-muted">No banned emails yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
