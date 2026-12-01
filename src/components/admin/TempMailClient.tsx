'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Crown, Copy, RefreshCw, Share2, Send, Mail, Check,
  Sparkles, ShieldCheck, Plus, Inbox, KeyRound, Menu, X,
  Archive, Trash2, Terminal, Edit3, User, ChevronDown,
  Globe, Calendar, Clock, Lock, ShieldOff
} from 'lucide-react';

interface Message {
  toAddress?: string;
  id: string;
  from: { address: string; name: string };
  subject: string;
  intro: string;
  text?: string;
  html?: string;
  otp?: string | null;
  createdAt: string;
}

interface StoredMail {
  address: string;
  token: string;
  createdAt: string;
  sites?: SiteUsage[];
}

const autoCheckedSites = new Set<string>();

interface SiteUsage {
  domain: string;
  name: string;
  logo: string;
  count: number;
  lastDate: string;
  lastSubject: string;
}

interface LogEntry {
  id: string;
  time: string;
  type: 'info' | 'success' | 'warn' | 'error';
  message: string;
}

const THREE_MIN_MS = 180000;

export default function SKTempMailPro() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [token, setToken] = useState<string>('');
  const [customPrefix, setCustomPrefix] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  useEffect(() => {
    const t = setInterval(() => {
      const cutoff = Date.now() - THREE_MIN_MS;
      setMessages((prev) => prev.filter((m) => new Date(m.createdAt).getTime() >= cutoff));
    }, 5000);
    return () => clearInterval(t);
  }, []);
  const [loading, setLoading] = useState<boolean>(false);
  const [allInbox, setAllInbox] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [copiedOtpId, setCopiedOtpId] = useState<string | null>(null);
  const [copiedLogId, setCopiedLogId] = useState<string | null>(null);

  const [isSharedMode, setIsSharedMode] = useState<boolean>(false);
  const [shareExpiresAt, setShareExpiresAt] = useState<number | null>(null);
  const [shareExpiredError, setShareExpiredError] = useState<string | null>(null);

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [storeOpen, setStoreOpen] = useState<boolean>(false);
  const [storedMails, setStoredMails] = useState<StoredMail[]>([]);
  const [copiedStoredAddr, setCopiedStoredAddr] = useState<string | null>(null);

  const [sitesModalEmail, setSitesModalEmail] = useState<string | null>(null);
  const [sitesLoading, setSitesLoading] = useState<boolean>(false);
  const [connectedSites, setConnectedSites] = useState<SiteUsage[]>([]);

  const [shareModalEmail, setShareModalEmail] = useState<string | null>(null);
  const [shareDays, setShareDays] = useState<number>(5);
  const [customDate, setCustomDate] = useState<string>('');
  const [generatedShareLink, setGeneratedShareLink] = useState<string>('');
  const [shareLinkCopied, setShareLinkCopied] = useState<boolean>(false);
  const [revokeSuccess, setRevokeSuccess] = useState<boolean>(false);

  const [telegramTarget, setTelegramTarget] = useState<string>('');
  const [gmailTarget, setGmailTarget] = useState<string>('');
  const [autoForward, setAutoForward] = useState<boolean>(true);
  const [forwardSavedToast, setForwardSavedToast] = useState<boolean>(false);
  const forwardedIds = useRef<Set<string>>(new Set());
  const emptyCheckCount = useRef<number>(0);

  const [logs, setLogs] = useState<LogEntry[]>([]);

  const pushLog = (type: LogEntry['type'], message: string, sendToCmd = false, source = 'SYSTEM') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs((prev) => [{ id: Math.random().toString(36).slice(2), time, type, message }, ...prev.slice(0, 29)]);

    if (sendToCmd) {
      fetch('/api/temp-mail/forward', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          logOnly: true,
          level: type === 'error' ? 'ERROR' : 'WARN',
          source,
          message,
        }),
      }).catch(() => {});
    }
  };

  useEffect(() => {
    setMounted(true);
    const params = new URLSearchParams(window.location.search);
    const mailIdParam = params.get("id");
    if (mailIdParam) {
      setIsSharedMode(true);
      fetch("/api/temp-mail/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify_id", id: mailIdParam }),
      })
        .then((r) => r.json())
        .then((d) => {
          if (d?.success && d.address) {
            setEmail(d.address);
            setToken(`id|||${d.accessId}`);
          } else {
            setShareExpiredError(d?.error || "Invalid Mail ID");
          }
        })
        .catch(() => setShareExpiredError("Could not load inbox"));
      return;
    }
    const shareCode = params.get("share");

    if (shareCode) {
      setIsSharedMode(true);
      verifySharedAccess(shareCode);
      return;
    }

    const savedTg = localStorage.getItem('sk_tg') || '';
    const savedGmail = localStorage.getItem('sk_gmail') || '';
    const savedAuto = localStorage.getItem('sk_autofwd');
    setTelegramTarget(savedTg);
    setGmailTarget(savedGmail);
    if (savedAuto !== null) {
      setAutoForward(savedAuto === 'true');
    }

    const savedStore: StoredMail[] = JSON.parse(localStorage.getItem('sk_stored_mails') || '[]');
    setStoredMails(savedStore);
    fetch("/api/admin/temp-mail-backup", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!Array.isArray(d?.mails)) return;
        const map = new Map<string, StoredMail>();
        for (const m of [...savedStore, ...d.mails]) if (m?.address) map.set(m.address, { ...(map.get(m.address) || {}), ...m });
        const merged = Array.from(map.values());
        setStoredMails(merged);
        localStorage.setItem("sk_stored_mails", JSON.stringify(merged));
      }).catch(() => {});

    const savedToken = localStorage.getItem('sk_token');
    const savedEmail = localStorage.getItem('sk_email');
    if (savedToken && savedEmail && savedEmail.endsWith('@skmodz.pro')) {
      setToken(savedToken);
      setEmail(savedEmail);
      pushLog('success', `Active session restored: ${savedEmail}`);
    } else {
      generateNewEmail();
    }
  }, []);

  useEffect(() => {
    const unchecked = storedMails.filter((m) => !autoCheckedSites.has(m.address));
    if (unchecked.length === 0) return;
    unchecked.forEach((m) => autoCheckedSites.add(m.address));

    (async () => {
      for (const m of unchecked) {
        try {
          const res = await fetch('/api/temp-mail/mail', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "site_history", token: `custom|||${m.address}` }),
          });
          const data = await res.json();
          if (data.success && Array.isArray(data.sites)) {
            setStoredMails((prev) => {
              const updated = prev.map((item) =>
                item.address === m.address ? { ...item, sites: data.sites } : item
              );
              localStorage.setItem("sk_stored_mails", JSON.stringify(updated));
    fetch("/api/admin/temp-mail-backup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mails: updated }) }).catch(() => {});
              return updated;
            });
          }
        } catch {}
      }
    })();
  }, [storedMails]);

  const saveForwardingSettings = () => {
    localStorage.setItem('sk_tg', telegramTarget.trim());
    localStorage.setItem('sk_gmail', gmailTarget.trim());
    localStorage.setItem('sk_autofwd', String(autoForward));
    forwardedIds.current.clear();
    setForwardSavedToast(true);
    const gmailCount = gmailTarget
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter((s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)).length;
    pushLog(
      'success',
      `Saved forwarding: ${gmailCount} Gmail(s)${telegramTarget.trim() ? ` + TG (${telegramTarget.trim()})` : ''}`
    );
    setTimeout(() => {
      setForwardSavedToast(false);
      setSidebarOpen(false);
    }, 800);
  };

  const verifySharedAccess = async (shareCode: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/temp-mail/mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_share', token: shareCode }),
      });
      const data = await res.json();
      if (!data.success) {
        setShareExpiredError(data.error || 'Access Expired');
        return;
      }
      setEmail(data.address);
      setToken(`shared|||${shareCode}`);
      setShareExpiresAt(data.exp);
      pushLog('info', `Shared access active for ${data.address}`);
    } catch {
      setShareExpiredError('Connection failed');
    } finally {
      setLoading(false);
    }
  };

  const saveToStore = (address: string, mailToken: string, currentList?: StoredMail[]) => {
    const base = currentList || JSON.parse(localStorage.getItem('sk_stored_mails') || '[]');
    if (base.some((m: StoredMail) => m.address === address)) return;
    const updated = [{ address, token: mailToken, createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...base];
    setStoredMails(updated);
    localStorage.setItem("sk_stored_mails", JSON.stringify(updated));
    fetch("/api/admin/temp-mail-backup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mails: updated }) }).catch(() => {});
  };

  const deleteStoredMail = (address: string) => {
    const updated = storedMails.filter((m) => m.address !== address);
    fetch("/api/admin/temp-mail-backup", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ address }) }).catch(() => {});
    setStoredMails(updated);
    localStorage.setItem("sk_stored_mails", JSON.stringify(updated));
    fetch("/api/admin/temp-mail-backup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mails: updated }) }).catch(() => {});
    pushLog('warn', `Stored mail deleted: ${address}`);
  };

  useEffect(() => {
    if (storeOpen && !isSharedMode) {
      fetch("/api/admin/temp-mail-backup", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (!Array.isArray(d?.mails)) return;
          setStoredMails((prev) => {
            const map = new Map<string, StoredMail>();
            for (const m of [...prev, ...d.mails]) if (m?.address) map.set(m.address, { ...(map.get(m.address) || {}), ...m });
            return Array.from(map.values());
          });
        }).catch(() => {});
    }
  }, [storeOpen, isSharedMode]);

  const toggleSellable = async (item: StoredMail) => {
    const nextVal = !item.sellable;
    setStoredMails((prev) => prev.map((m) => (m.address === item.address ? { ...m, sellable: nextVal, sold: nextVal ? false : m.sold } : m)));
    const r = await fetch("/api/admin/temp-mail-backup", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address: item.address, sellable: nextVal }),
    }).catch(() => null);
    const d = r && r.ok ? await r.json().catch(() => null) : null;
    if (d?.accessId) {
      setStoredMails((prev) => prev.map((m) => (m.address === item.address ? { ...m, accessId: d.accessId } : m)));
    }
  };

  const switchStoredMail = (item: StoredMail) => {
    setEmail(item.address);
    setToken(item.token);
    setMessages([]);
    emptyCheckCount.current = 0;
    localStorage.setItem('sk_email', item.address);
    localStorage.setItem('sk_token', item.token);
    setStoreOpen(false);
    pushLog('info', `Switched active mail to: ${item.address}`);
  };

  const getNextSerialNumber = (): number => {
    const stored: StoredMail[] = JSON.parse(localStorage.getItem('sk_stored_mails') || '[]');
    let maxNum = 0;
    for (const item of stored) {
      const match = item.address.match(/^skmodzofc(\d+)@skmodz\.pro$/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) maxNum = num;
      }
    }
    return maxNum + 1;
  };

  const generateNewEmail = async (customName?: string) => {
    setLoading(true);
    setMessages([]);
    emptyCheckCount.current = 0;

    const cleanCustom = customName ? customName.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '') : '';
    const nextSerial = cleanCustom ? 1 : getNextSerialNumber();

    pushLog('info', cleanCustom ? `Generating ${cleanCustom}@skmodz.pro...` : `Generating skmodzofc${nextSerial}@skmodz.pro...`);

    try {
      const res = await fetch('/api/temp-mail/mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generate',
          serialNumber: nextSerial,
          customPrefix: cleanCustom || undefined,
        }),
      });
      const data = await res.json();

      if (!data.success) {
        pushLog('error', `Mail creation failed: ${data.error}`, false);
        setEmail('Error - Click New Mail');
        return;
      }

      setEmail(data.address);
      setToken(data.token);
      if (cleanCustom) setCustomPrefix('');
      localStorage.setItem('sk_email', data.address);
      localStorage.setItem('sk_token', data.token);
      saveToStore(data.address, data.token);
      window.history.replaceState({}, '', '/');
      pushLog('success', `Created & Stored: ${data.address}`);
    } catch (err: any) {
      pushLog('error', `Server connection error: ${err.message}`, false);
      setEmail('Error - Click New Mail');
    } finally {
      setLoading(false);
    }
  };

  const handleCustomCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrefix.trim()) return;
    generateNewEmail(customPrefix);
  };

  const openConnectedSites = async (targetAddr: string) => {
    setSitesModalEmail(targetAddr);
    setSitesLoading(true);
    setConnectedSites([]);
    try {
      const res = await fetch('/api/temp-mail/mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'site_history', token: `custom|||${targetAddr}` }),
      });
      const data = await res.json();
      if (data.success) {
        const fetchedSites = data.sites || [];
        setConnectedSites(fetchedSites);
        setStoredMails((prev) => {
          const updated = prev.map((item) =>
            item.address === targetAddr ? { ...item, sites: fetchedSites } : item
          );
          localStorage.setItem("sk_stored_mails", JSON.stringify(updated));
    fetch("/api/admin/temp-mail-backup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mails: updated }) }).catch(() => {});
          return updated;
        });
      }
    } catch {
      setConnectedSites([]);
    } finally {
      setSitesLoading(false);
    }
  };

  const openTimedShareModal = (targetAddr: string) => {
    setShareModalEmail(targetAddr);
    setShareDays(5);
    setCustomDate('');
    setGeneratedShareLink('');
    setShareLinkCopied(false);
    setRevokeSuccess(false);
  };

  const handleGenerateTimedShare = async () => {
    if (!shareModalEmail) return;
    setRevokeSuccess(false);
    let expTimestamp = Date.now() + shareDays * 24 * 60 * 60 * 1000;
    if (customDate) {
      const parsed = new Date(`${customDate}T23:59:59`).getTime();
      if (!isNaN(parsed) && parsed > Date.now()) {
        expTimestamp = parsed;
      }
    }

    try {
      const res = await fetch('/api/temp-mail/mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_share',
          address: shareModalEmail,
          expiresAt: expTimestamp,
        }),
      });
      const data = await res.json();
      if (data.success) {
        const url = `${window.location.origin}/temp-mail?share=${encodeURIComponent(data.shareCode)}`;
        setGeneratedShareLink(url);
        navigator.clipboard.writeText(url);
        setShareLinkCopied(true);
        pushLog('success', `Timed share link created for ${shareModalEmail}`);
        setTimeout(() => setShareLinkCopied(false), 3000);
      }
    } catch {}
  };

  const handleRevokeShare = async () => {
    if (!shareModalEmail) return;
    try {
      const res = await fetch('/api/temp-mail/mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'revoke_share',
          address: shareModalEmail,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedShareLink('');
        setRevokeSuccess(true);
        pushLog('warn', `All shared access stopped for ${shareModalEmail}`);
      }
    } catch {}
  };

  const fetchMessages = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/temp-mail/mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'messages', token, allInbox }),
      });
      const data = await res.json();

      if (!data.success) {
        if (data.expired) {
          setShareExpiredError(data.error);
          return;
        }
        pushLog('error', `Inbox sync error: ${data.error}`, false);
        return;
      }

      const latestMsgs: Message[] = (data.messages || []).slice(0, 1);
      setMessages(latestMsgs);

      if (latestMsgs.length === 0) {
        emptyCheckCount.current += 1;
        if (emptyCheckCount.current === 3 && !isSharedMode) {
          pushLog('warn', `No OTP yet for ${email} (Waiting for delivery...)`, true, 'OTP_WAIT');
        }
      } else {
        emptyCheckCount.current = 0;
        const msg = latestMsgs[0];
        if (!forwardedIds.current.has(msg.id)) {
          forwardedIds.current.add(msg.id);
          pushLog('success', `Latest OTP arrived from: ${msg.from.address}`);

          if (!isSharedMode && autoForward && (telegramTarget.trim() || gmailTarget.trim())) {
            const fwdRes = await fetch('/api/temp-mail/forward', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                telegramTarget: telegramTarget.trim(),
                gmailTarget: gmailTarget.trim(),
                emailData: {
                  from: msg.from.address,
                  subject: msg.subject,
                  otp: msg.otp || null,
                  text: msg.text || msg.intro,
                  html: msg.html || '',
                },
              }),
            });
            const fwdData = await fwdRes.json();
            if (!fwdData.success) {
              pushLog('error', `Forward failed: ${fwdData.error}`, false);
            } else {
              const targets = (fwdData.forwardedTo || []).join(' & ');
              pushLog('success', `Latest OTP Forwarded to ${targets}`);
              if (fwdData.partialErrors?.length) {
                pushLog('warn', `Partial warning: ${fwdData.partialErrors.join(' | ')}`, false);
              }
            }
          }
        }
      }
    } catch (error: any) {
      pushLog('error', `Network error while syncing: ${error.message}`, false);
    }
  };

  useEffect(() => {
    if (!token || shareExpiredError) return;
    fetchMessages();
    const interval = setInterval(fetchMessages, 2500);
    return () => clearInterval(interval);
  }, [token, telegramTarget, gmailTarget, autoForward, shareExpiredError]);

  const handleCopyOtp = (e: React.MouseEvent, msgId: string, otp: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(otp);
    setCopiedOtpId(msgId);
    setTimeout(() => setCopiedOtpId(null), 2000);
  };

  const handleCopyLog = (log: LogEntry) => {
    navigator.clipboard.writeText(`[${log.time}] ${log.message}`);
    setCopiedLogId(log.id);
    setTimeout(() => setCopiedLogId(null), 1500);
  };

  const handleCopyEmail = () => {
    if (!email || email.startsWith('Error')) return;
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatShortDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (!mounted) {
    return <div className="rounded-[24px] bg-white p-6 card-shadow" />;
  }

  if (shareExpiredError) {
    return (
      <div className="rounded-[24px] bg-white p-6 card-shadow text-ink flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white card-shadow border border-rose-500/40 rounded-2xl p-6 text-center space-y-4 shadow-2xl">
          <div className="w-14 h-14 mx-auto rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-bold text-ink">Access Stopped</h2>
          <p className="text-sm text-muted">{shareExpiredError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-ink font-sans flex flex-col">
      {!isSharedMode && sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-80 max-w-[88vw] bg-white card-shadow border-r border-line h-full p-5 flex flex-col justify-between z-10 shadow-2xl overflow-y-auto">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-magenta" />
                  <h2 className="font-bold text-base text-magenta">OTP Forwarding</h2>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg bg-lav-soft hover:bg-[#fbe7f8] text-ink-soft">
                  <X className="w-5 h-5" />
                </button>
              </div>

              
              <div className="flex items-center justify-between bg-lav-soft border border-line p-3.5 rounded-xl">
                <span className="text-sm font-medium text-ink">Auto Forward Status</span>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={autoForward} onChange={(e) => setAutoForward(e.target.checked)} className="accent-amber-500 w-4 h-4" />
                  <span className={`text-xs font-bold ${autoForward ? 'text-emerald-400' : 'text-muted'}`}>
                    {autoForward ? 'ON' : 'OFF'}
                  </span>
                </label>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-ink-soft font-medium mb-1.5">
                    Telegram Chat ID অথবা @Username
                  </label>
                  <div className="relative">
                    <Send className="w-4 h-4 text-sky-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={telegramTarget}
                      onChange={(e) => setTelegramTarget(e.target.value)}
                      placeholder="যেমন: 8516438799 অথবা @mychannel"
                      className="w-full bg-lav-soft border border-line focus:border-amber-500/60 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-ink-soft font-medium mb-1.5">
                    ফ্রেন্ড / ইউজারদের Gmail (একাধিক হলে কমা বা নতুন লাইন দিন)
                  </label>
                  <div className="relative">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 absolute left-3.5 top-3" />
                    <textarea
                      rows={4}
                      value={gmailTarget}
                      onChange={(e) => setGmailTarget(e.target.value)}
                      placeholder={"friend1@gmail.com, friend2@gmail.com\nuser3@gmail.com"}
                      className="w-full bg-lav-soft border border-line focus:border-amber-500/60 rounded-xl pl-10 pr-3 py-2.5 text-xs sm:text-sm outline-none font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 space-y-2">
              {forwardSavedToast && (
                <p className="text-center text-xs text-emerald-400 font-semibold">
                  সেটিংস সেভ হয়েছে! লেটেস্ট OTP ফরওয়ার্ড হবে।
                </p>
              )}
              <button
                onClick={saveForwardingSettings}
                className="w-full py-2.5 rounded-xl btn-gradient text-white font-bold text-sm shadow-lg active:scale-95 transition"
              >
                Save Forwarding Settings
              </button>
            </div>
          </aside>
        </div>
      )}

      {!isSharedMode && storeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setStoreOpen(false)} />
          <div className="relative w-full max-w-lg bg-white card-shadow border border-line rounded-2xl p-5 shadow-2xl z-10 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-line pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <Archive className="w-5 h-5 text-magenta" />
                <h2 className="font-bold text-base text-ink">Store Mail ({storedMails.length}) · Sellable: {storedMails.filter((m) => m.sellable && !m.sold).length}</h2>
              </div>
              <button onClick={() => setStoreOpen(false)} className="p-1.5 rounded-lg bg-lav-soft hover:bg-[#fbe7f8] text-ink-soft">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-2.5 pr-1">
              {storedMails.length === 0 ? (
                <p className="text-center text-muted text-sm py-8">কোনো মেইল এখনো স্টোর হয়নি।</p>
              ) : (
                storedMails.map((item) => (
                  <div
                    key={item.address}
                    className={`flex items-center justify-between gap-2 p-3 rounded-xl border ${
                      item.address === email ? 'bg-[#fbe7f8] border-magenta/40' : 'bg-lav-soft border-line'
                    }`}
                  >
                    <div role="button" tabIndex={0} onClick={() => switchStoredMail(item)} className="cursor-pointer text-left min-w-0 flex-1">
                      <p className="font-mono text-xs sm:text-sm text-ink truncate">{item.address}</p>
                      {item.accessId && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigator.clipboard.writeText(`${window.location.origin}/temp-mail?id=${item.accessId}`);
                            setCopiedStoredAddr(item.address);
                            setTimeout(() => setCopiedStoredAddr(null), 1500);
                          }}
                          title="Copy Chrome Access Link"
                          className="mt-1 inline-flex items-center gap-1 rounded-md bg-[#fbe7f8] border border-magenta/30 px-2 py-0.5 font-mono text-[10px] font-extrabold text-magenta"
                        >
                          <span>ID: {item.accessId}</span>
                          {copiedStoredAddr === item.address ? (
                            <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500 px-1.5 py-0.5 text-[9px] text-white">
                              <Check className="h-2.5 w-2.5" /> Copied
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-0.5 rounded bg-magenta px-1.5 py-0.5 text-[9px] text-white">
                              <Copy className="h-2.5 w-2.5" /> Copy
                            </span>
                          )}
                        </button>
                      )}
                      <span className="text-[10px] text-muted">
                        Created: {item.createdAt} {item.address === email ? '• Active' : '• Tap to open'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <label
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-bold ${
                          item.sold
                            ? "border-rose-300 bg-rose-50 text-rose-600"
                            : item.sellable
                              ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                              : "border-line bg-white text-muted"
                        }`}
                        title="Check to allow auto-sell on website"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(item.sellable)}
                          
                          onChange={() => void toggleSellable(item)}
                          className="h-3.5 w-3.5 accent-emerald-600"
                        />
                        {item.sold ? "SOLD" : "Sell"}
                      </label>
                      <button
                        onClick={() => openConnectedSites(item.address)}
                        title="Connected Sites & Accounts"
                        className="p-2 rounded-lg bg-gradient-to-tr from-amber-500/20 to-purple-500/20 border border-magenta/40 hover:from-amber-500 hover:to-yellow-400 text-magenta hover:text-white transition"
                      >
                        {item.sites && item.sites.length > 0 ? (
                              <div className="flex items-center -space-x-1">
                                {item.sites.slice(0, 4).map((s) => (
                                  <img
                                    key={s.domain}
                                    src={s.logo}
                                    alt={s.name}
                                    title={`${s.name} (${s.count})`}
                                    className="w-4 h-4 rounded-full border border-slate-900 bg-white object-contain"
                                  />
                                ))}
                                {item.sites.length > 4 && (
                                  <span className="pl-1.5 text-[10px] font-bold text-magenta">+{item.sites.length - 4}</span>
                                )}
                                <span className="ml-2 px-1.5 py-0.5 rounded-full bg-amber-400 text-white text-[10px] font-extrabold leading-none">{item.sites.length}</span>
                              </div>
                            ) : (
                              <Globe className="w-4 h-4" />
                            )}
                      </button>

                      <button
                        onClick={() => openTimedShareModal(item.address)}
                        title="Share / Revoke Access"
                        className="p-2 rounded-lg bg-indigo-500/20 border border-indigo-400/30 hover:bg-indigo-500 text-indigo-700 hover:text-ink transition"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(item.address);
                          setCopiedStoredAddr(item.address);
                          setTimeout(() => setCopiedStoredAddr(null), 1500);
                        }}
                        title="Copy Mail"
                        className="p-2 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-white text-magenta transition"
                      >
                        {copiedStoredAddr === item.address ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => deleteStoredMail(item.address)}
                        title="Delete Mail"
                        className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500 text-rose-400 hover:text-ink transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {sitesModalEmail && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSitesModalEmail(null)} />
          <div className="relative w-full max-w-md bg-white card-shadow border border-magenta/30 rounded-2xl p-5 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2 min-w-0">
                <Globe className="w-5 h-5 text-magenta shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-ink">Used Sites & Accounts</h3>
                  <p className="text-[11px] font-mono text-magenta truncate">{sitesModalEmail}</p>
                </div>
              </div>
              <button onClick={() => setSitesModalEmail(null)} className="p-1.5 rounded-lg bg-slate-800 text-ink-soft">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto space-y-2.5">
              {sitesLoading ? (
                <p className="text-center text-xs text-muted py-6">সাইটগুলোর তথ্য খোঁজা হচ্ছে...</p>
              ) : connectedSites.length === 0 ? (
                <p className="text-center text-xs text-muted py-6">এই মেইল দিয়ে এখনো কোনো সাইটে অ্যাকাউন্ট তৈরি বা OTP রিসিভ হয়নি।</p>
              ) : (
                connectedSites.map((site) => (
                  <div key={site.domain} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-lav-soft border border-line">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={site.logo} alt={site.name} className="w-8 h-8 rounded-lg bg-slate-800 p-1 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink truncate">{site.name}</p>
                        <p className="text-[11px] text-muted truncate">{site.domain}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Account Active ({site.count})
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {shareModalEmail && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShareModalEmail(null)} />
          <div className="relative w-full max-w-md bg-white card-shadow border border-indigo-500/40 rounded-2xl p-5 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2 min-w-0">
                <Share2 className="w-5 h-5 text-magenta shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-ink">Share & Control Access</h3>
                  <p className="text-[11px] font-mono text-magenta truncate">{shareModalEmail}</p>
                </div>
              </div>
              <button onClick={() => setShareModalEmail(null)} className="p-1.5 rounded-lg bg-slate-800 text-ink-soft">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-ink-soft">কত দিনের জন্য ফ্রেন্ড এই মেইলের OTP অ্যাক্সেস করতে পারবে?</p>
              <div className="grid grid-cols-4 gap-2">
                {[1, 5, 15, 30].map((d) => (
                  <button
                    key={d}
                    onClick={() => {
                      setShareDays(d);
                      setCustomDate('');
                    }}
                    className={`py-2 rounded-xl text-xs font-bold border transition ${
                      !customDate && shareDays === d
                        ? 'bg-indigo-500 text-ink border-indigo-400'
                        : 'bg-lav-soft text-ink-soft border-line hover:border-slate-600'
                    }`}
                  >
                    {d} দিন
                  </button>
                ))}
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs text-muted mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-magenta" />
                  অথবা নির্দিষ্ট তারিখ সিলেক্ট করুন (Expire Date):
                </label>
                <input
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="w-full bg-lav-soft border border-line focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-ink outline-none"
                />
              </div>

              <button
                onClick={handleGenerateTimedShare}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-ink font-bold text-xs sm:text-sm shadow-lg transition active:scale-95"
              >
                {shareLinkCopied ? 'Share Link Copied!' : 'Generate & Copy Share Link'}
              </button>

              {generatedShareLink && (
                <div className="p-2.5 rounded-xl bg-lav-soft border border-emerald-500/30 text-[11px] font-mono text-emerald-700 break-all">
                  {generatedShareLink}
                </div>
              )}

              <div className="pt-3 border-t border-line space-y-2">
                <button
                  onClick={handleRevokeShare}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-400 hover:text-ink border border-rose-500/40 font-bold text-xs sm:text-sm transition active:scale-95"
                >
                  <ShieldOff className="w-4 h-4" />
                  <span>Stop / Revoke Friend Access</span>
                </button>

                {revokeSuccess && (
                  <p className="text-center text-xs text-rose-400 font-medium">
                    এই মেইলের আগে শেয়ার করা সব লিংক বন্ধ করে দেওয়া হয়েছে।
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <header className="rounded-2xl border-2 border-purple-300/80 bg-gradient-to-r from-[#ede9fe] via-white to-[#fae8ff] shadow-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {!isSharedMode && (
              <button
                onClick={() => setSidebarOpen(true)}
                aria-label="Open OTP Forwarding Menu"
                className="p-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-line text-magenta transition active:scale-95"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

            <div className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-yellow-300 rounded-xl blur opacity-40 group-hover:opacity-75 transition"></div>
                <div className="relative p-2 rounded-xl btn-gradient text-white shadow-md">
                  <Crown className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-xl font-black tracking-wider bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(251,191,36,0.25)]">
                    SK TEMP MAIL <span className="bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent">PRO</span>
                  </h1>
                  <span className="text-[9px] sm:text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/10 text-magenta border border-magenta/40 font-extrabold shadow-[0_0_12px_rgba(251,191,36,0.2)]">
                    {isSharedMode ? 'SHARED' : 'VIP'}
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.18em] text-muted/90 uppercase">
                  Instant OTP &amp; Cloud Mail Suite
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto w-full px-4 py-6 space-y-6 flex-1">
        {isSharedMode && shareExpiresAt && (
          <div className="flex items-center justify-between gap-2 bg-[#fbe7f8] border border-magenta/30 rounded-xl px-4 py-2.5 text-xs text-magenta font-semibold">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-magenta shrink-0" />
              <span>Shared Inbox Access • মেয়াদ শেষ হবে: <strong>{new Date(shareExpiresAt).toLocaleString()}</strong></span>
            </div>
          </div>
        )}

        <section className="rounded-[22px] border-2 border-purple-300 bg-gradient-to-br from-[#f3e8ff] via-[#f5f3ff] to-[#e0e7ff] p-4 sm:p-6 shadow-lg space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex-1 bg-lav-soft border border-line rounded-xl px-4 py-3.5 flex items-center justify-between gap-2 overflow-hidden">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-5 h-5 text-magenta shrink-0" />
                <span className="font-mono text-sm sm:text-base text-ink truncate select-all">
                  {loading ? 'Loading Mail...' : email || 'skmodzofc1@skmodz.pro'}
                </span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="shrink-0 flex items-center gap-1.5 btn-gradient text-white text-white font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-lg transition active:scale-95"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            {!isSharedMode ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex items-center gap-2.5">
                <button
                  onClick={() => generateNewEmail()}
                  disabled={loading}
                  className="flex items-center justify-center gap-1.5 bg-lav-soft hover:bg-[#fbe7f8] text-ink text-xs sm:text-sm font-medium px-3.5 py-3 rounded-xl border border-line transition"
                >
                  <Plus className="w-4 h-4 text-magenta" />
                  <span>New Mail</span>
                </button>

                <button
                  onClick={() => setStoreOpen(true)}
                  className="flex items-center justify-center gap-1.5 bg-[#fbe7f8] hover:bg-[#f5d0f0] text-magenta border border-magenta/30 text-xs sm:text-sm font-semibold px-3.5 py-3 rounded-xl transition"
                >
                  <Archive className="w-4 h-4 text-magenta" />
                  <span>Store Mail ({storedMails.length})</span>
                </button>

                <button
                  onClick={fetchMessages}
                  className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md text-xs sm:text-sm font-bold px-4 py-3 rounded-xl transition"
                >
                  <RefreshCw className="w-4 h-4 text-sky-400" />
                  <span>Refresh</span>
                </button>

                <button
                  onClick={() => email && openTimedShareModal(email)}
                  className="flex items-center justify-center gap-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-700 border border-indigo-500/30 text-xs sm:text-sm font-medium px-3.5 py-3 rounded-xl transition"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            ) : (
              <button
                onClick={fetchMessages}
                className="flex items-center justify-center gap-1.5 bg-lav-soft hover:bg-[#fbe7f8] text-ink text-xs sm:text-sm font-medium px-4 py-3 rounded-xl border border-line transition"
              >
                <RefreshCw className="w-4 h-4 text-sky-400" />
                <span>Refresh Inbox</span>
              </button>
            )}
          </div>

          {!isSharedMode && (
            <form onSubmit={handleCustomCreate} className="flex items-center gap-2 pt-1 border-t border-line/70">
              <div className="flex-1 flex items-center bg-lav-soft border border-line focus-within:border-amber-500/60 rounded-xl overflow-hidden">
                <Edit3 className="w-4 h-4 text-muted ml-3.5 shrink-0" />
                <input
                  type="text"
                  value={customPrefix}
                  onChange={(e) => setCustomPrefix(e.target.value)}
                  placeholder="কাস্টম নাম লিখুন (যেমন: skvip)"
                  className="w-full bg-transparent px-3 py-2.5 text-xs sm:text-sm text-ink outline-none font-mono"
                />
                <span className="px-3 py-2.5 text-xs sm:text-sm font-mono text-magenta bg-white card-shadow border-l border-line shrink-0">
                  @skmodz.pro
                </span>
              </div>
              <button
                type="submit"
                disabled={loading || !customPrefix.trim()}
                className="shrink-0 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition active:scale-95"
              >
                Create
              </button>
            </form>
          )}
        </section>

        {/* Latest Single OTP Box */}
        <section className="space-y-4">
          <div className="bg-white border-2 border-purple-300/80 rounded-[22px] overflow-hidden flex flex-col shadow-lg">
            <div className="px-4 py-3.5 border-b border-purple-200 flex items-center justify-between bg-gradient-to-r from-purple-100 via-fuchsia-50 to-indigo-100">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Inbox className="w-4 h-4 text-magenta" />
                <span>Latest OTP ({messages.length})</span>
              </div>
              <span className="text-[11px] text-muted">Auto-syncing 2.5s</span>
              <button
                type="button"
                onClick={() => setAllInbox((v) => !v)}
                className={`ml-2 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold border ${allInbox ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600" : "border-line bg-lav-soft text-muted"}`}
              >
                {allInbox ? "All 50+ Mails: ON" : "Single Mail Only"}
              </button><span className="hidden"></span>
            </div>

            {messages.length === 0 ? (
              <div className="p-12 text-center text-muted space-y-2">
                <Mail className="w-10 h-10 mx-auto opacity-30" />
                <p className="text-sm">এখনো কোনো লেটেস্ট OTP আসেনি...</p>
              </div>
            ) : (
              <div>
                {messages.slice(0, 1).map((msg) => (
                  <div key={msg.id} className="bg-lav-soft p-4 sm:p-5 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-slate-600/80 flex items-center justify-center shrink-0 text-ink">
                          <User className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm sm:text-base font-semibold text-ink truncate">
                              {msg.from.name || msg.from.address}
                            </span>
                            <span className="text-xs text-muted shrink-0">
                              {formatShortDate(msg.createdAt)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted mt-0.5">
                            <span>to me</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>

                      {msg.otp && (
                        <button
                          onClick={(e) => handleCopyOtp(e, msg.id, msg.otp!)}
                          className="shrink-0 flex items-center gap-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-700 font-bold text-xs px-3 py-2 rounded-xl transition active:scale-95"
                        >
                          {copiedOtpId === msg.id ? <Check className="w-3.5 h-3.5" /> : <KeyRound className="w-3.5 h-3.5" />}
                          <span>{copiedOtpId === msg.id ? 'Copied!' : `Copy OTP: ${msg.otp}`}</span>
                        </button>
                      )}
                    </div>

                    <div className="text-sm font-medium text-ink border-b border-line/80 pb-2">
                      {msg.toAddress && (
                      <span className="mb-1 inline-block rounded-full bg-[#fbe7f8] px-2.5 py-0.5 font-mono text-[10px] font-bold text-magenta">
                        To: {msg.toAddress}
                      </span>
                    )}
                    <div>{msg.subject}</div>
                    </div>

                    {msg.html ? (
                      <div
                        className="text-sm text-ink leading-relaxed break-words space-y-3 [&_a]:text-sky-400 [&_a]:underline [&_p]:my-2 [&_table]:max-w-full [&_img]:max-w-full overflow-x-auto"
                        dangerouslySetInnerHTML={{ __html: msg.html }}
                      />
                    ) : (
                      <div className="text-sm text-ink whitespace-pre-wrap leading-relaxed break-words">
                        {msg.text || msg.intro}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* System & OTP Log with Copy Option */}
        {!isSharedMode && (
          <section className="bg-white card-shadow border border-line/90 rounded-2xl overflow-hidden shadow-lg">
            <div className="px-4 py-2.5 bg-white card-shadow border-b border-line/90 flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted">
                <Terminal className="w-3.5 h-3.5 text-muted" />
                <span className="text-[11px] font-semibold tracking-wider uppercase">System & OTP Log</span>
              </div>
              <div className="flex items-center gap-2">
                {logs.length > 0 && (
                  <button
                    onClick={(e) => {
                      const allText = logs.map((l) => `[${l.time || ""}] ${l.message || ""}`).join("\n");
                      navigator.clipboard.writeText(allText);
                      const btn = e.currentTarget;
                      btn.innerText = "Copied!";
                      btn.classList.add("text-emerald-400", "border-emerald-500/40");
                      setTimeout(() => {
                        btn.innerText = "Copy All";
                        btn.classList.remove("text-emerald-400", "border-emerald-500/40");
                      }, 1500);
                    }}
                    className="text-[11px] px-2.5 py-0.5 rounded-md bg-slate-800/90 hover:bg-slate-700 text-magenta border border-line/80 font-medium transition active:scale-95"
                  >
                    Copy All
                  </button>
                )}
                <button
                  onClick={() => setLogs([])}
                  className="text-[11px] px-2 py-0.5 rounded-md text-muted hover:text-rose-400 hover:bg-rose-500/10 transition"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="p-3.5 max-h-48 overflow-y-auto font-mono text-xs space-y-1.5">
              {logs.length === 0 ? (
                <p className="text-slate-600 text-[11px]">Ready. Waiting for events...</p>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="flex items-start justify-between gap-2 text-[11px] leading-relaxed group">
                    <div className="flex items-start gap-2.5 min-w-0 flex-1">
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                          log.type === 'error'
                            ? 'bg-rose-500'
                            : log.type === 'warn'
                            ? 'bg-amber-400'
                            : log.type === 'success'
                            ? 'bg-emerald-400'
                            : 'bg-slate-500'
                        }`}
                      />
                      <span className="text-slate-600 shrink-0">{log.time}</span>
                      <span
                        className={`break-words ${
                          log.type === 'error'
                            ? 'text-rose-400'
                            : log.type === 'warn'
                            ? 'text-magenta/90'
                            : log.type === 'success'
                            ? 'text-emerald-400/90'
                            : 'text-muted'
                        }`}
                      >
                        {log.message}
                      </span>
                    </div>

                    
                  </div>
                ))
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
