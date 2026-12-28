import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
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
    images: "/assets/dorian-hero.jpg",
  },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#2b3166", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`.reveal,.climb-text li{opacity:1;transform:none}.climb,.climb-stage{height:auto}.climb-stage,.climb-text,.climb-text li{position:static}.climb-stage{padding:32px}.climb-text{display:grid;gap:28px}.climb-stage svg{display:none}`}</style>
        </noscript>
        <Header />
        <main>{children}</main>
        <Footer />
        <RevealOnScroll />
      </body>
    </html>
  );
}
