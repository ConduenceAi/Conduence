import type { NextConfig } from "next";

import { APP_LOGIN_URL } from "./src/lib/login";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/login",
        destination: APP_LOGIN_URL,
        permanent: false,
      },
      // "Docs" was a reading list of two outside articles; Learn is the docs.
      { source: "/docs", destination: "/reading-list", permanent: true },
    ];
  },
  async headers() {
    // Keep text summaries and fonts fetchable while excluding them from search results.
    const noIndexFiles = [
      "/llms.txt",
      "/llms-full.txt",
      "/llm.txt",
      "/_next/static/media/:filename.woff2",
    ].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }));
    return [
      ...noIndexFiles,
      {
        // File names are not hashed, so cache for a week, not "immutable".
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev",
      },
    ],
  },
};

export default nextConfig;
