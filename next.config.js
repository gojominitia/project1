/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // If you have image optimization needs, configure here
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Environment variables configuration
  env: {
    CUSTOM_KEY: 'my-value',
  },
}

module.exports = nextConfig