import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ireland Wealth Hub | Wisdom, Wealth, Wellness & Wanderlust",
  description:
    "Discover old Irish sayings, educational investing tips, health and wellness advice, and beautiful places to visit across Ireland.",
  keywords: [
    "Ireland",
    "Irish sayings",
    "investing tips",
    "wellness",
    "travel Ireland",
    "wealth education",
  ],
  openGraph: {
    title: "Ireland Wealth Hub",
    description:
      "Wisdom, wealth, wellness, and wanderlust — your guide to living well the Irish way.",
    url: "https://irelandwealthhub.com",
    siteName: "Ireland Wealth Hub",
    locale: "en_IE",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Ireland Wealth Hub — green and gold Irish landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ireland Wealth Hub",
    description: "Wisdom, wealth, wellness, and wanderlust from the Emerald Isle.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IE" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
