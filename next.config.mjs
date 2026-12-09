/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  output: 'export',
  trailingSlash: true,
  basePath: '/rey-pulgo-portfolio',
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
