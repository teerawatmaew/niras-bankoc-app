import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow images from Wix CDN during development/testing
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
      },
    ],
  },
};

export default nextConfig;
