import type { Metadata, Viewport } from "next";
import { DM_Sans, Cormorant_Garamond, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import FooterCurtain from "./components/FooterCurtain";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";
import Cursor from "./components/Cursor";
import BubbleInk from "./components/BubbleInk";
import ZoomFix from "./components/ZoomFix";
import CastHops from "./components/CastHops";
import MusicProvider from "./components/Music";
import ConsoleHello from "./components/ConsoleHello";
import { Analytics } from "@vercel/analytics/next";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: "500",
  style: "normal",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pacolau.com"),
  title: { default: "Paco Lau", template: "Paco Lau: %s" },
  description: "Paco Lau is a UC Berkeley Data Science & Economics student working across data science, design and photography.",
  twitter: { card: "summary_large_image" },
};

// Phone browsers tint their toolbar to match the cream page
export const viewport: Viewport = { themeColor: "#F5F0E8" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior: Next.js jumps to the top of a new page, rather than gliding past its sections (globals.css makes scrolling smooth)
    <html lang="en" data-scroll-behavior="smooth" className={`${dmSans.variable} ${cormorant.variable} ${bebasNeue.variable} h-full`}>
      <body className="min-h-full bg-[#F5F0E8] text-[#181a18] antialiased">
        <ZoomFix />
        <ScrollToTop />
        <Navbar />
        <MusicProvider><FooterCurtain>{children}</FooterCurtain></MusicProvider>
        <BackToTop />
        <Cursor />
        <CastHops />
        <BubbleInk />
        <ConsoleHello />
        {/* Cookieless page views; counts ?utm_source= etc. per link */}
        <Analytics />
      </body>
    </html>
  );
}
