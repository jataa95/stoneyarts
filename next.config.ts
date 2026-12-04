import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Bypass the Vercel image optimiser: images in /public/works are
    // pre-sized and compressed, and are served as-is.
    unoptimized: true,
  },
};

export default nextConfig;
