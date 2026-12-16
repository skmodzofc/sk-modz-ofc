import { NextResponse } from 'next/server';
import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { db } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

const SHARE_SECRET = process.env.GMAIL_APP_PASSWORD || 'sk_temp_mail_pro_secret_2026';
const THREE_MINUTES_MS = 3 * 60 * 1000;
const REVOKE_FILE = path.join(process.cwd(), 'revoked_shares.json');

function getRevokedMap(): Record<string, number> {
  try {
    if (fs.existsSync(REVOKE_FILE)) {
      return JSON.parse(fs.readFileSync(REVOKE_FILE, 'utf-8'));
    }
  } catch {}
  return {};
}

function saveRevokedTime(address: string, timestamp: number) {
  const map = getRevokedMap();
  map[address.toLowerCase()] = timestamp;
  fs.writeFileSync(REVOKE_FILE, JSON.stringify(map, null, 2), 'utf-8');
}

function makeMailId(address: string) {
  const secret = process.env.JWT_SECRET || process.env.GMAIL_APP_PASSWORD || "sk_mail_id_2026";
  return "SK" + crypto.createHmac("sha256", secret).update(address.toLowerCase()).digest("hex").toUpperCase().slice(0, 14);
}

function signSharePayload(address: string, exp: number, iat: number): string {
  return crypto
    .createHmac('sha256', SHARE_SECRET)
    .update(`${address}|${exp}|${iat}`)
    .digest('hex')
    .slice(0, 24);
}

function decodeAndVerifyShareToken(
  rawToken: string
): { address: string; exp: number } | { error: string; expired?: boolean } {
  try {
    const jsonStr = Buffer.from(rawToken, 'base64url').toString('utf-8');
    const parsed = JSON.parse(jsonStr);
    const { address, exp, iat = 0, sig } = parsed;
    if (!address || !exp || !sig) return { error: 'Invalid share link' };

    const expectedSig = signSharePayload(address, exp, iat);
    if (sig !== expectedSig) return { error: 'Invalid or tampered share link' };

    const revokedMap = getRevokedMap();
    const revokedAt = revokedMap[address.toLowerCase()];
    if (revokedAt && iat <= revokedAt) {
      return {
        error: 'মালিক এই মেইলের অ্যাক্সেস বন্ধ করে দিয়েছেন (Access Revoked)',
        expired: true,
      };
    }

    if (Date.now() > exp) {
      return {
        error: 'এই শেয়ার লিংকটির মেয়াদ শেষ হয়ে গেছে (Access Expired)',
        expired: true,
      };
    }
    return { address, exp };
  } catch {
    return { error: 'Invalid share link' };
  }
}

async function getImapClient() {
  const rows = await db.setting.findMany({ where: { key: { in: ["temp_mail_gmail_user", "temp_mail_gmail_pass"] } } }).catch(() => []);
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  const user = (map.temp_mail_gmail_user || process.env.GMAIL_USER || "").trim();
  const pass = (map.temp_mail_gmail_pass || process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "").trim();

  if (!user || !pass) {
    throw new Error("API Settings-এ Gmail User ও App Password সেট করুন");
  }

  const client = new ImapFlow({
    host: "imap.gmail.com",
    port: 993,
    secure: true,
    auth: { user, pass },
    logger: false,
  });

  try {
    await client.connect();
  } catch (e: any) {
    const msg = String(e?.responseText || e?.message || "");
    if (/invalid credentials|authentication|login/i.test(msg)) {
      throw new Error("Gmail App Password ভুল বা মেয়াদোত্তীর্ণ — API Settings থেকে নতুন App Password দিন");
    }
    throw e;
  }
  return client;
}

function extractOtpFromText(text: string): string | null {
  const match = text.match(/\b\d{4,8}\b/);
  return match ? match[0] : null;
}

function getRootDomain(emailAddr: string): string {
  const domainPart = (emailAddr.split('@')[1] || '').toLowerCase();
  const parts = domainPart.split('.');
  if (parts.length >= 2) {
    return parts.slice(-2).join('.');
  }
  return domainPart;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limiter = checkRateLimit(`tempmail:${ip}`, 30, 60 * 1000);
    if (!limiter.allowed) {
      return NextResponse.json({ success: false, error: 'Too many requests. Please wait a moment.' }, { status: 429 });
    }

    const body = await req.json();
    const { action, token, serialNumber, customPrefix, address: reqAddress, expiresAt, allInbox } = body;

    if (action === 'generate') {
      let username = '';
      if (customPrefix && typeof customPrefix === 'string' && customPrefix.trim() !== '') {
        username = customPrefix.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
      }
      if (!username) {
        const count = serialNumber || 1;
        username = `skmodzofc${count}`;
      }

      const address = `${username}@skmodz.pro`;
      console.log(`\x1b[32m[CMD SUCCESS - CUSTOM MAIL CREATED]:\x1b[0m ${address}`);
      return NextResponse.json({
        success: true,
        address,
        accessId: makeMailId(address),
        token: `custom|||${address}`,
      });
    }

    if (action === 'verify_id') {
      const cleanId = String(body?.id || '').trim().toUpperCase();
      const rows = await db.tempMailBackup.findMany();
      const hit = rows.find((r: any) => (r.accessId || makeMailId(r.address)) === cleanId);
      if (!hit) return NextResponse.json({ success: false, error: 'এই ID-টি মেয়াদোত্তীর্ণ বা পাওয়া যায়নি' }, { status: 404 });
      return NextResponse.json({ success: true, address: hit.address, accessId: hit.accessId || makeMailId(hit.address) });
    }

    if (action === 'create_share') {
      if (!reqAddress || !expiresAt) {
        return NextResponse.json({ success: false, error: 'Address and expiry required' }, { status: 400 });
      }
      const exp = Number(expiresAt);
      const iat = Date.now();
      const sig = signSharePayload(reqAddress, exp, iat);
      const shareCode = Buffer.from(JSON.stringify({ address: reqAddress, exp, iat, sig })).toString('base64url');
      return NextResponse.json({ success: true, shareCode, exp });
    }

    if (action === 'revoke_share') {
      if (!reqAddress) {
        return NextResponse.json({ success: false, error: 'Address required' }, { status: 400 });
      }
      saveRevokedTime(reqAddress, Date.now());
      console.log(`\x1b[33m[CMD REVOKED - SHARE ACCESS STOPPED]:\x1b[0m ${reqAddress}`);
      return NextResponse.json({ success: true, message: 'Access revoked successfully' });
    }

    if (action === 'verify_share') {
      const result = decodeAndVerifyShareToken(token || '');
      if ('error' in result) {
        return NextResponse.json({ success: false, error: result.error, expired: !!result.expired }, { status: 403 });
      }
      return NextResponse.json({ success: true, address: result.address, exp: result.exp });
    }

    let targetEmail = '';
    if (token && token.startsWith('id|||')) {
      const cleanId = token.split('|||')[1].trim().toUpperCase();
      const rows = await db.tempMailBackup.findMany();
      const hit = rows.find((r: any) => (r.accessId || makeMailId(r.address)) === cleanId);
      if (!hit) return NextResponse.json({ success: false, error: 'Invalid Mail ID' }, { status: 404 });
      targetEmail = hit.address;
    } else if (token && token.startsWith('custom|||')) {
      const email = token.split('|||')[1]?.trim()?.toLowerCase() || '';
      if (!email.endsWith('@skmodz.pro')) {
        return NextResponse.json({ success: false, error: 'Only @skmodz.pro addresses are allowed' }, { status: 400 });
      }
      targetEmail = email;
    } else if (token && token.startsWith('shared|||')) {
      const shareCode = token.split('|||')[1];
      const verified = decodeAndVerifyShareToken(shareCode);
      if ('error' in verified) {
        return NextResponse.json({ success: false, error: verified.error, expired: !!verified.expired }, { status: 403 });
      }
      targetEmail = verified.address;
    } else {
      return NextResponse.json({ success: false, error: 'Click "New Mail" to generate @skmodz.pro' }, { status: 400 });
    }

    if (action === 'site_history') {
      let client: ImapFlow | null = null;
      try {
        client = await getImapClient();
        const lock = await client.getMailboxLock('INBOX');
        const siteMap = new Map<string, { domain: string; name: string; logo: string; count: number; lastDate: string; lastSubject: string }>();

        try {
          const uids = await client.search({ to: targetEmail }, { uid: true });
          const recentUids = (uids || []).slice(-50).reverse();

          if (recentUids.length > 0) {
            for await (const msg of client.fetch(recentUids, { envelope: true, uid: true }, { uid: true })) {
              const subjLower = (msg.envelope?.subject || "").toLowerCase();
              const isOtpOnly = /\b(otp|one[- ]time|passcode|2fa|two[- ]factor|login code|sign[- ]in code|security code|reset.*password|password reset)\b/.test(subjLower) || (/verification code/.test(subjLower) && !/(welcome|register|sign ?up|creat|activat)/.test(subjLower));
              const isCreated = /(welcome|account created|successfully registered|registration|sign ?up|thank you for joining|confirm your (email|account)|verify your (email|account)|activate your account|account is ready|getting started|new account)/.test(subjLower);
              if (isOtpOnly || !isCreated) continue;
              const fromObj = msg.envelope?.from?.[0];
              const fromAddr = fromObj?.address || '';
              const domain = getRootDomain(fromAddr);
              if (!domain) continue;

              const siteName = fromObj?.name || domain.split('.')[0].toUpperCase();
              const msgDate = msg.envelope?.date ? new Date(msg.envelope.date).toISOString() : new Date().toISOString();

              if (!siteMap.has(domain)) {
                siteMap.set(domain, {
                  domain,
                  name: siteName,
                  logo: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`,
                  count: 1,
                  lastDate: msgDate,
                  lastSubject: msg.envelope?.subject || 'Account / Verification',
                });
              } else {
                const existing = siteMap.get(domain)!;
                existing.count += 1;
              }
            }
          }
        } finally {
          lock.release();
        }

        await client.logout();
        return NextResponse.json({ success: true, sites: Array.from(siteMap.values()) });
      } catch (err: any) {
        if (client) {
          try { await client.logout(); } catch {}
        }
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
      }
    }

    // শুধুমাত্র শেষ ৫ মিনিটের ভেতরে আসা সবচেয়ে লেটেস্ট ১টি OTP/মেইল রিটার্ন করবে
    if (action === 'messages') {
      const sessionUser = await getSessionUser();
      const isAdmin = sessionUser?.role === 'ADMIN' || sessionUser?.role === 'SUBADMIN';
      const isAll = Boolean(allInbox) && isAdmin && Boolean(token && token.startsWith('custom|||'));
      let client: ImapFlow | null = null;
      try {
        client = await getImapClient();
        const lock = await client.getMailboxLock('INBOX');
        const messages: any[] = [];
        const now = Date.now();

        try {
          let uids = isAll
            ? await client.search({ since: new Date(Date.now() - 24 * 60 * 60 * 1000) }, { uid: true })
            : await client.search({ to: targetEmail }, { uid: true });
          if (!isAll && (!uids || uids.length === 0)) {
            uids = await client.search({ since: new Date(Date.now() - 24 * 60 * 60 * 1000) }, { uid: true });
          }
          const recentUids = (uids || []).slice(-20).reverse();

          if (recentUids.length > 0) {
            for await (const msg of client.fetch(recentUids, { envelope: true, internalDate: true, source: true, uid: true }, { uid: true })) {
              const msgTime = msg.internalDate
                ? new Date(msg.internalDate).getTime()
                : msg.envelope?.date
                  ? new Date(msg.envelope.date).getTime()
                  : 0;

              if (!msgTime || now - msgTime > THREE_MINUTES_MS) {
                continue;
              }
              const toList = (msg.envelope?.to || []).map((t: any) => (t?.address || "").toLowerCase());
              const rawFull = msg.source ? msg.source.toString("utf8").toLowerCase() : "";
              let matchedTo = targetEmail.toLowerCase();
              if (isAll) {
                const envSk = toList.find((x: string) => x.endsWith("@skmodz.pro"));
                const rawSk = rawFull.match(/([a-z0-9._-]+@skmodz\.pro)/)?.[1];
                matchedTo = envSk || rawSk || "";
                if (!matchedTo) continue;
              } else {
                const tLow = targetEmail.toLowerCase();
                if (!toList.includes(tLow) && !rawFull.includes(tLow)) continue;
              }

              const fromObj = msg.envelope?.from?.[0];
              let cleanText = '';
              let cleanHtml = '';

              if (msg.source) {
                const parsed = await simpleParser(msg.source);
                cleanText = (parsed.text || '').trim();
                cleanHtml = typeof parsed.html === 'string' ? parsed.html : '';
              }

              const otp = extractOtpFromText(cleanText || cleanHtml.replace(/<[^>]+>/g, ' '));

              messages.push({
                id: String(msg.uid),
                from: {
                  address: fromObj?.address || 'unknown',
                  name: fromObj?.name || fromObj?.address || 'Unknown',
                },
                subject: msg.envelope?.subject || '(No Subject)',
                intro: `To: ${targetEmail}`,
                text: cleanText,
                html: cleanHtml,
                otp,
                msgTime,
                toAddress: typeof matchedTo !== 'undefined' ? matchedTo : targetEmail,
                createdAt: new Date(msgTime).toISOString(),
              });
            }
          }
        } finally {
          lock.release();
        }

        await client.logout();

        // সময় অনুযায়ী সাজিয়ে শুধুমাত্র ১টি লেটেস্ট মেইল পাঠানো হচ্ছে
        messages.sort((a, b) => b.msgTime - a.msgTime);
        const latestOnly = messages.length > 0 ? [messages[0]] : [];

        return NextResponse.json({ success: true, messages: latestOnly });
      } catch (err: any) {
        if (client) {
          try { await client.logout(); } catch {}
        }
        console.error(`\x1b[31m[CMD ERROR - IMAP SYNC]:\x1b[0m ${err.message}`);
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    console.error(`\x1b[31m[CRITICAL CMD ERROR]:\x1b[0m ${error.message}`);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
