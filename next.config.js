/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [],
    unoptimized: true,
  },
  // Enable experimental features if needed
  experimental: {
    // App directory is stable in Next.js 13.4+
  },
}

module.exports = nextConfig 