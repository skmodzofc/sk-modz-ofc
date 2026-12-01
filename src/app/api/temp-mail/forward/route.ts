import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import axios from 'axios';
import https from 'node:https';
import { requireAdmin } from '@/lib/admin';

const ipv4Agent = new https.Agent({ family: 4 });

function extractOtp(raw: string): string | null {
  if (!raw) return null;
  const plain = raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const labeled = plain.match(/(?:code|otp|verification|pin)[^0-9]{0,25}(\d{4,8})\b/i);
  if (labeled) return labeled[1];
  const standalone = plain.match(/\b\d{4,8}\b/);
  return standalone ? standalone[0] : null;
}

export async function POST(req: Request) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  try {
    const body = await req.json();

    if (body.logOnly) {
      const level = body.level || 'WARN';
      const color = level === 'ERROR' ? '\x1b[31m' : '\x1b[33m';
      console.log(`${color}[CMD ${level} - ${body.source || 'APP'}]:\x1b[0m ${body.message}`);
      return NextResponse.json({ success: true });
    }

    const { telegramTarget, gmailTarget, emailData } = body;
    const errors: string[] = [];
    const successes: string[] = [];

    const combinedSource = `${emailData?.otp || ''} ${emailData?.subject || ''} ${emailData?.text || ''} ${emailData?.html || ''}`;
    const detectedOtp = emailData?.otp || extractOtp(combinedSource);
    const cleanText = (emailData?.text || (emailData?.html || '').replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 3500);

    // Telegram-এ ফরওয়ার্ড
    if (telegramTarget && String(telegramTarget).trim() !== '') {
      const botToken = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
      if (!botToken || botToken === 'YOUR_BOT_TOKEN' || botToken === 'your_telegram_bot_token_here') {
        errors.push('Telegram Bot Token .env.local ফাইলে বসানো নেই');
      } else {
        try {
          let rawChatId = String(telegramTarget).trim();
          if (rawChatId.includes('t.me/')) {
            const parts = rawChatId.split('t.me/')[1].split('/')[0].split('?')[0];
            rawChatId = parts.startsWith('@') ? parts : `@${parts}`;
          } else if (!/^-?\d+$/.test(rawChatId) && !rawChatId.startsWith('@')) {
            rawChatId = `@${rawChatId}`;
          }

          const otpLine = detectedOtp ? `🔑 <b>OTP Code:</b> <code>${detectedOtp}</code>\n\n` : '';
          const tgMessage =
            `📩 <b>SK TEMP MAIL PRO - Latest OTP</b>\n` +
            `━━━━━━━━━━━━━━━━━━━━\n` +
            otpLine +
            `👤 <b>From:</b> ${emailData?.from || 'Unknown'}\n` +
            `📌 <b>Subject:</b> ${emailData?.subject || 'No Subject'}\n\n` +
            `📝 <b>Message:</b>\n${cleanText}`;

          await axios.post(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
              chat_id: rawChatId,
              text: tgMessage,
              parse_mode: 'HTML',
            },
            { httpsAgent: ipv4Agent, timeout: 10000 }
          );
          successes.push('Telegram');
          console.log(`\x1b[32m[CMD SUCCESS - TELEGRAM]:\x1b[0m OTP sent to ${rawChatId}`);
        } catch (tgErr: any) {
          const desc = tgErr?.response?.data?.description || tgErr.message || 'Unknown error';
          errors.push(`Telegram (${desc})`);
          console.error(`\x1b[31m[CMD ERROR - TELEGRAM]:\x1b[0m ${desc}`);
        }
      }
    }

    // একাধিক ফ্রেন্ড/ইউজারের Gmail-এ আসল OTP ফরওয়ার্ড
    if (gmailTarget && String(gmailTarget).trim() !== '') {
      const gmailUser = process.env.GMAIL_USER;
      const gmailPass = process.env.GMAIL_APP_PASSWORD;

      if (!gmailUser || !gmailPass) {
        errors.push('Gmail credentials .env.local ফাইলে নেই');
      } else {
        const recipients = String(gmailTarget)
          .split(/[\n,;]+/)
          .map((item) => item.trim())
          .filter((item) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item));

        if (recipients.length === 0) {
          errors.push('সঠিক কোনো Gmail অ্যাড্রেস পাওয়া যায়নি');
        } else {
          try {
            const transporter = nodemailer.createTransport({
              service: 'gmail',
              auth: { user: gmailUser, pass: gmailPass },
            });

            const subjectLine = detectedOtp
              ? `[OTP: ${detectedOtp}] ${emailData?.subject || 'New OTP'}`
              : `[OTP] ${emailData?.subject || 'New Message'}`;

            const bodyText =
              `Latest OTP: ${detectedOtp || 'Check message below'}\n` +
              `From: ${emailData?.from || 'Unknown'}\n` +
              `Subject: ${emailData?.subject || 'No Subject'}\n` +
              `------------------------------------\n` +
              `${cleanText}`;

            for (const toAddr of recipients) {
              await transporter.sendMail({
                from: `"SK TEMP MAIL PRO" <${gmailUser}>`,
                to: toAddr,
                subject: subjectLine,
                text: bodyText,
              });
              console.log(`\x1b[32m[CMD SUCCESS - GMAIL]:\x1b[0m OTP sent to ${toAddr}`);
            }
            successes.push(`Gmail (${recipients.length})`);
          } catch (mailErr: any) {
            errors.push(`Gmail (${mailErr.message})`);
            console.error(`\x1b[31m[CMD ERROR - GMAIL]:\x1b[0m ${mailErr.message}`);
          }
        }
      }
    }

    if (errors.length > 0 && successes.length === 0) {
      return NextResponse.json({ success: false, error: errors.join(' | ') }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      forwardedTo: successes,
      partialErrors: errors,
    });
  } catch (error: any) {
    console.error(`\x1b[31m[CRITICAL CMD ERROR - FORWARD]:\x1b[0m ${error.message}`);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
