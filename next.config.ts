import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // The old Vercel address forwards to the site's own domain, path and query kept.
      {
        source: "/:path*",
        has: [{ type: "host", value: "ai-eng-news.vercel.app" }],
        destination: "https://news.tobrun.com/:path*",
        permanent: true,
      },
      { source: "/page/1", destination: "/", permanent: true },
      { source: "/topics/:topic/page/1", destination: "/topics/:topic", permanent: true },
    ];
  },
};

export default nextConfig;
