import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    esmExternals: true,
  },
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable", // 1 year, immutable
          },
        ],
      },
    ];
  },
  transpilePackages: [], // Remove unnecessary transpilations
};

export default nextConfig;
