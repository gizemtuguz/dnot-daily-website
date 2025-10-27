/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: []
  },
  experimental: {
    // enable support for App Router (already default in Next 14)
  }
};

module.exports = nextConfig;