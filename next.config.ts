import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost', port: '3001', pathname: '/**' },
    ],
  },
  serverExternalPackages: ['sqlite3'],
};

export default nextConfig;
