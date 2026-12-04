import type { Metadata, Viewport } from "next";
import { Vazirmatn, Cormorant_Garamond } from "next/font/google";
import Providers from "@/components/layout/Providers";
import "./globals.css";

const fa = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-fa", display: "swap" });
const latin = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-latin", display: "swap",
});

export const metadata: Metadata = {
  title: "AURUM | ساعت‌های مکانیکی و اتوماتیک",
  description: "مجموعه‌ای منتخب از ساعت‌های اصل با گارانتی معتبر",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#09080a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${fa.variable} ${latin.variable}`}>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
