import type { NextConfig } from "next";

const vercelConfig: NextConfig = {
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

// Standby copy for Cloudflare: plain files in out/. Cloudflare handles clean
// addresses itself and reads its headers from cloudflare/_headers.
const cloudflareConfig: NextConfig = { output: "export", images: { unoptimized: true } };

export default process.env.STATIC_EXPORT ? cloudflareConfig : vercelConfig;
