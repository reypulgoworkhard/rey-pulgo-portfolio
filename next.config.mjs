/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  output: 'export',
  trailingSlash: true,
  // Base path is only needed for GitHub Pages, not for Vercel
  basePath: process.env.VERCEL === '1' ? '' : '/rey-pulgo-portfolio',
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
