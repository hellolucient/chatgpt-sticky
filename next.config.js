/** @type {import('next').NextConfig} */
const nextConfig = {
  // Force Next.js to use the Pages Router
  useFileSystemPublicRoutes: true,
  // Disable the App Router
  experimental: {
    appDir: false,
  }
};

module.exports = nextConfig; 