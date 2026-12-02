import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Turbopack doesn't pick a stray
  // parent-directory lockfile as the root (which breaks module resolution).
  turbopack: {
    root: import.meta.dirname,
  },
  experimental: {
    // Inline the (small, ~17 KB) Tailwind CSS into the HTML so it isn't a
    // render-blocking request. Big win for mobile First/Largest Contentful Paint.
    inlineCss: true,
    optimizePackageImports: ["lucide-react", "framer-motion", "@sanity/ui"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/shop/perfume',
        destination: '/shop/bespoke-fragrance-favor',
        permanent: true, // 301 redirect — tells Google the new URL is canonical
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/admin/studio/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
      {
        // Cache immutable static assets for 1 year
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Cache optimized images for 1 day
        source: '/_next/image',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
    ];
  },
  // Compress responses
  compress: true,
};

export default nextConfig;
