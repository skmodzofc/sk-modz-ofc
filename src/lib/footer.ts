export type FooterLinkItem = {
  title: string;
  sub?: string;
  url: string;
  icon: string;
};

export type FooterColumnItem = {
  heading: string;
  links: FooterLinkItem[];
};

export const DEFAULT_FOOTER_COLUMNS: FooterColumnItem[] = [
  {
    heading: "OFFICIAL CHANNELS",
    links: [
      { title: "Telegram Main Channel", sub: "Announcements & Updates", url: "#", icon: "send" },
      { title: "WhatsApp Channel", sub: "Direct Alerts on WhatsApp", url: "#", icon: "whatsapp" },
      { title: "Discord Server", sub: "Join the Global Club", url: "#", icon: "discord" },
      { title: "এখানে সকল ধরনের ফাইল পেয়ে যাবেন", sub: "UNDEAD ALL FILE UPDATE", url: "#", icon: "folder" },
      { title: "কেন আমাদের থেকে কিনবেন", sub: "SK MODZ OFC PANEL PAYMENT PROF", url: "#", icon: "badge" },
      { title: "ID BUY SELL", sub: "VIP MEMBER ACCESS ONLY", url: "#", icon: "users" },
    ],
  },
  {
    heading: "SOCIAL CONNECT",
    links: [
      { title: "YouTube", sub: "Tutorials & Gameplay", url: "#", icon: "youtube" },
      { title: "YouTube Setup", sub: "Channel setup & tutorial", url: "#", icon: "wrench" },
      { title: "Tik Tok", sub: "Shorts & gameplay", url: "#", icon: "tiktok" },
    ],
  },
  {
    heading: "DIRECT CONTACT",
    links: [
      { title: "NATU X MODZ", sub: "OWNER OF SK MODZ OFC", url: "#", icon: "user" },
      { title: "SK MODZ OFC MIRAZ", sub: "", url: "#", icon: "user" },
      { title: "SK MODZ OFC HRIDOY", sub: "", url: "#", icon: "user" },
    ],
  },
];
