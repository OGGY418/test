import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'earn.superteam.fun',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'jup.ag',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'cryptologos.cc',
        pathname: '**',
      },
    ],
    // This part bypasses the private IP check if the remote pattern still fails
    unoptimized: true, 
  },
};

export default nextConfig;