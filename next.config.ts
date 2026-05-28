import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Next's internal lint runner can pass deprecated options depending on ESLint versions.
    // We keep `npm run lint` as the source of truth for CI/local.
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
