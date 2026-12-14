import type { NextConfig } from "next";
import { compounds } from "./src/lib/catalog";

const nextConfig: NextConfig = {
  // Inline the public manifest once in the cacheable comparison client bundle.
  env: { COMPARISON_SLUGS: compounds.map(({ slug }) => slug).join(",") },
  poweredByHeader: false,
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [{ source: "/history", destination: "/story", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
