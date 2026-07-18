import type { Metadata } from "next";
import { Geist, Noto_Sans_JP } from "next/font/google";
import { PwaRegister } from "@/components/pwa-register";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoSansJapanese = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: {
    default: "Michi — Japanese for real life",
    template: "%s · Michi",
  },
  description:
    "A practical, adaptive Japanese learning path from first sounds to confident real-world conversation.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/icon-192.png",
  },
  openGraph: {
    type: "website",
    title: "Michi — Japanese for real life",
    description: "A practical, adaptive Japanese learning path from first sounds to confident real-world conversation.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "A paper-cut learning path leading to a conversation in Japan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Michi — Japanese for real life",
    description: "A practical, adaptive Japanese learning path from first sounds to confident real-world conversation.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${notoSansJapanese.variable} antialiased`}
      >
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
