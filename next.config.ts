/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https', 
        hostname: 'assets.aceternity.com',
      },
    ],
  },
  eslint: {
    // Don't block build on ESLint errors
    ignoreDuringBuilds: true,
  },
  // Clean URLs and better performance
  trailingSlash: false,
  poweredByHeader: false,
  compress: true,
  // Ensure clean routing
  experimental: {
    optimizeCss: true,
  },
};

module.exports = nextConfig;
