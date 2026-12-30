import type { NextConfig } from "next";
import { compounds } from "./src/lib/catalog";
import { facetHeaders } from "./src/lib/facets";

const nextConfig: NextConfig = {
  // Inline the public manifest once in the cacheable comparison client bundle.
  env: { COMPARISON_NAMES: JSON.stringify(Object.fromEntries(compounds.map(({ slug, name }) => [slug, name]))) },
  // Fontkit reads its bundled data via file URLs that need native Node resolution.
  serverExternalPackages: ["fontkit"],
  poweredByHeader: false,
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [{ source: "/history", destination: "/story", permanent: true }];
  },
  async headers() {
    // Unversioned hero files may change, so limit browser reuse to one day.
    const heroHeaders = [{ key: "Cache-Control", value: "public, max-age=86400" }];
    return [
      ...facetHeaders(),
      ...["/catalog-search", "/quick-jump"].map(source => ({
        source, headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      })),
      {
        source: "/figures/insulin-:variant(3i40|mobile)-:width([0-9]+).:format(avif|webp|png)",
        headers: heroHeaders,
      },
      {
        source: "/figures/insulin-3i40.png",
        headers: heroHeaders,
      },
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
