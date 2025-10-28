/** @type {import('next').NextConfig} */
import path from 'path';

const nextConfig = {
  async redirects() {
    return [
      {
        source: '/index',
        destination: '/',
        permanent: true,
      },
    ]
  },
  images: {
    qualities: [100],
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  // Set the workspace root to silence Next.js workspace detection warnings
  turbopack: {
    root: path.resolve(process.cwd(), '..'),
  },
};

export default nextConfig;