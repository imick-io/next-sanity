/** @type {import('next').NextConfig} */
import path from 'path';
import getRewritesAndRedirects from "./sanity/lib/get-rewrites-and-redirects.mjs";

const nextConfig = {
  async redirects() {
    const { redirects: dynamicRedirects } = await getRewritesAndRedirects();

    const redirects = [
      {
        source: '/index',
        destination: '/',
        permanent: true,
      },
    ];

    return [...redirects, ...dynamicRedirects];
  },
  async rewrites() {
    const { rewrites } = await getRewritesAndRedirects();

    return rewrites;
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