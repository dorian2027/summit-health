import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealOnScroll } from "@/components/Reveal";
import { site } from "@/components/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Summit Health", template: "%s · Summit Health" },
  icons: {
    icon: { url: "/assets/favicon-512.png", type: "image/png", sizes: "512x512" },
    apple: "/assets/favicon-512.png",
  },
  openGraph: {
    title: "Summit Health · Dorian Soanes",
    description: "Functional medicine nutrition that works with your biology.",
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    images: { url: "/assets/share.jpg", width: 1200, height: 630, alt: "Dorian Soanes, Summit Health" },
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#2b3166", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        <Header />
        <main>{children}</main>
        <Footer />
        <RevealOnScroll />
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
