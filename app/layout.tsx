import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";
import "./landing.css";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn[wght].ttf",
  variable: "--font-vazirmatn",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#191817",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.pageTitle || `${siteConfig.name} | مهندس نرم‌افزار`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.bio,
  keywords: [
    siteConfig.name,
    siteConfig.title,
    "توسعه‌دهنده نرم‌افزار",
    "مهندسی نرم‌افزار",
    "یوتیوب فارسی",
    "خودکارسازی فرایندها",
    "طراحی وب‌اپلیکیشن",
    "توسعه نرم‌افزار سفارشی",
    "توسعه وب",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} | مهندس نرم‌افزار`,
    title: siteConfig.pageTitle || `${siteConfig.name} | مهندس نرم‌افزار`,
    description: siteConfig.bio,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - مهندس نرم‌افزار`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.pageTitle || `${siteConfig.name} | مهندس نرم‌افزار`,
    description: siteConfig.bio,
    creator: siteConfig.socials.youtube.handle || `@${siteConfig.name}`,
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans selection:bg-brand/20 selection:text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
