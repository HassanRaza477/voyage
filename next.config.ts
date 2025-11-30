import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
    domains: ['images.unsplash.com'],
    // Alternatively, you can use remotePatterns (recommended in newer Next.js versions):
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
