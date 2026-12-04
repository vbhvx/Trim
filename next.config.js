/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    // The landing page is the front door; its buttons open /dashboard.
    return { beforeFiles: [{ source: "/", destination: "/landing/index.html" }] };
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

module.exports = nextConfig;
