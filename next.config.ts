import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Old .html addresses keep working
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page(application|programs|thank-you).html", destination: "/:page", permanent: true },
      { source: "/index", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      { source: "/stories/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      { source: "/assets/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
    ];
  },
};

export default config;
