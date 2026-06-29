import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve AVIF first (≈20–30% smaller than WebP at the same quality),
    // fall back to WebP, then the original. next/image resizes per `sizes`.
    formats: ['image/avif', 'image/webp'],
    // Cache optimized variants for 31 days (Vercel also edge-caches them).
    minimumCacheTTL: 2678400,
    remotePatterns: [],
  },
};

export default withNextIntl(nextConfig);
