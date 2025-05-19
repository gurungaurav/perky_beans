import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    esmExternals: true,
  },
  transpilePackages: [], // Remove unnecessary transpilations
};

export default nextConfig;
