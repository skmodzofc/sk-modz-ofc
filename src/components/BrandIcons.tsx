import React from "react";

export function TelegramLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#229ED9" />
      <path
        fill="#fff"
        d="M16.9 7.6 14.9 17c-.15.66-.54.82-1.1.51l-3.04-2.24-1.47 1.41c-.16.16-.3.3-.61.3l.22-3.1 5.64-5.1c.25-.22-.05-.34-.38-.12l-6.97 4.39-3-.94c-.65-.2-.67-.65.14-.97l11.73-4.52c.54-.2 1.02.13.84.98Z"
      />
    </svg>
  );
}

export function WhatsAppLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        fill="#fff"
        d="M16.6 14.3c-.25-.13-1.48-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.36-.77-1.86-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.43 1.03 2.6.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.59.21-1.09.15-1.19-.06-.1-.23-.17-.48-.29Z"
      />
    </svg>
  );
}

export function DiscordLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="6" fill="#5865F2" />
      <path
        fill="#fff"
        d="M17.2 7.8a11.3 11.3 0 0 0-2.8-.87l-.14.28a10.2 10.2 0 0 0-4.52 0L9.6 6.93a11.3 11.3 0 0 0-2.8.87C5.03 10.47 4.55 13.07 4.79 15.64a11.4 11.4 0 0 0 3.43 1.74l.42-.58c-.5-.19-.98-.42-1.43-.7l.12-.09c2.74 1.27 5.72 1.27 8.43 0l.12.09c-.45.28-.93.51-1.43.7l.42.58a11.4 11.4 0 0 0 3.43-1.74c.28-2.98-.48-5.56-1.1-7.84ZM9.7 14.07c-.67 0-1.22-.62-1.22-1.38s.54-1.38 1.22-1.38c.68 0 1.23.62 1.22 1.38 0 .76-.54 1.38-1.22 1.38Zm4.6 0c-.67 0-1.22-.62-1.22-1.38s.54-1.38 1.22-1.38c.68 0 1.23.62 1.22 1.38 0 .76-.54 1.38-1.22 1.38Z"
      />
    </svg>
  );
}

export function YouTubeLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#FF0000" />
      <path fill="#fff" d="M10 8.8 15.8 12 10 15.2V8.8Z" />
    </svg>
  );
}

export function TikTokLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="6" fill="#111827" />
      <path
        fill="#25F4EE"
        d="M15.8 8.3a3.6 3.6 0 0 1-2.1-1.9V13a3.6 3.6 0 1 1-3.1-3.56v1.85a1.8 1.8 0 1 0 1.3 1.72V5.5h1.8a3.6 3.6 0 0 0 2.1 2.8Z"
      />
      <path
        fill="#FE2C55"
        d="M16.4 8.8a3.6 3.6 0 0 1-2.1-1.9v6.6a3.6 3.6 0 1 1-3.1-3.56v1.85a1.8 1.8 0 1 0 1.3 1.72V6h1.8a3.6 3.6 0 0 0 2.1 2.8Z"
      />
      <path
        fill="#fff"
        d="M16.1 8.55A3.6 3.6 0 0 1 14 6.65v6.6a3.6 3.6 0 1 1-3.1-3.56v1.85a1.8 1.8 0 1 0 1.3 1.72V5.75H14a3.6 3.6 0 0 0 2.1 2.8Z"
      />
    </svg>
  );
}

export function GatewayBadges() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex items-center gap-1 rounded-md bg-[#E2136E]/10 px-1.5 py-0.5 text-[10px] font-extrabold text-[#E2136E]">
        <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
          <path fill="#E2136E" d="M2 3.5 9.5 2 14 7.5 8 14 5.5 9.5 2 3.5Z" />
        </svg>
        bKash
      </span>
      <span className="inline-flex items-center gap-1 rounded-md bg-[#F6921E]/15 px-1.5 py-0.5 text-[10px] font-extrabold text-[#D96B08]">
        <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" fill="#F6921E" />
          <path fill="#fff" d="M5.5 10.5V5.5h1.4l2.2 2.9V5.5h1.4v5H9.1L6.9 7.6v2.9H5.5Z" />
        </svg>
        Nagad
      </span>
    </span>
  );
}

export function GoogleLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.3C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l4 3.1c.9-2.9 3.6-5 6.7-5Z" />
    </svg>
  );
}

export function BinanceLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#F3BA2F"
        d="M12 2 7.5 6.5 9.2 8.2 12 5.4l2.8 2.8 1.7-1.7L12 2Zm-7.5 7.5L2.8 11.2 4.5 12.9 6.2 11.2 4.5 9.5Zm15 0-1.7 1.7 1.7 1.7 1.7-1.7-1.7-1.7ZM12 9.2 9.2 12 12 14.8 14.8 12 12 9.2Zm0 9.4-2.8-2.8-1.7 1.7L12 22l4.5-4.5-1.7-1.7L12 18.6Z"
      />
    </svg>
  );
}
