import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SupportWidget from "@/components/SupportWidget";
import SecurityGuard from "@/components/SecurityGuard";
import { getConfig } from "@/lib/config";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SK MODZ OFC | Premium Key Reseller",
  icons: { icon: [{ url: "/sk-icon.png?v=5", type: "image/png" }], apple: "/sk-icon.png?v=5" },
  description: "Premium licence key reseller — panels, mods and bots with instant delivery.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  let aiOn = false;
  try { const c = await getConfig(); aiOn = c.ai_support_enabled === "true" && Boolean(c.gemini_api_key?.trim()); } catch {}
  return (
    <html lang="en" className={`${jakarta.variable} antialiased h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}  
        <SecurityGuard />
        <SupportWidget initialEnabled={aiOn} />
      </body>
    </html>
  );
}
