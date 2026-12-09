import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // GHL's badge editor loads these images cross-origin (canvas), so they need CORS.
        source: "/badges/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
      {
        // Community logo files are loaded by GHL editors (canvas upload helper).
        source: "/brand/community/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
      {
        // Course thumbnails are fetched by the GHL course editor upload helper.
        source: "/course-thumbs/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/breakthrough", destination: "/duplication", permanent: true },
      { source: "/elite", destination: "/building", permanent: true },
      { source: "/elite/checkout", destination: "/building/checkout", permanent: true },
      { source: "/elite/thank-you", destination: "/building/payment-verification", permanent: true },
      { source: "/building/thank-you", destination: "/building/payment-verification", permanent: true },
      { source: "/duplication/thank-you", destination: "/duplication/payment-verification", permanent: true },
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "vibe.filesafe.space",
      },
      {
        protocol: "https",
        hostname: "assets.cdn.filesafe.space",
      },
    ],
  },
};

export default nextConfig;
