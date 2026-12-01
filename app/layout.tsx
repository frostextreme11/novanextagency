import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.novanext.it.com"),
  title: "Jasa Pembuatan Website & Aplikasi Mobile Premium - NovaNext IT Agency",
  description: "Jasa bikin website keren murah, buat website, bikin aplikasi mobile brand sendiri, dan sistem kasir POS untuk UMKM dan Corporate. Konsultasi Gratis!",
  keywords: ["Bikin website keren murah", "buat website", "bikin aplikasi mobile brand sendiri", "bikin website brand sendiri", "jasa bikin website", "jasa bikin aplikasi mobile", "jasa bikin aplikasi android"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`dark scroll-smooth ${manrope.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link rel="alternate" type="application/rss+xml" title="Blog NovaNext" href="/feed.xml" />
      </head>
      <body className="bg-background-dark bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(99,102,241,0.16),transparent_70%)] text-slate-300 font-body antialiased overflow-x-hidden min-h-screen selection:bg-primary selection:text-white">
        {/* ponytail: static radial-gradient on body replaces fixed noise.svg + 3x blur(100px) animate-blob layers */}
        {children}
      </body>
    </html>
  );
}
