/** @type {import('next').NextConfig} */
const basePath = "/refactored-eureka";

const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages only serves static files, so this ships a static export
  // instead of a Node server build. See README.md "Deploying to GitHub Pages".
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    // Static export has no Image Optimization server — ship images as-is.
    unoptimized: true,
  },
};

module.exports = nextConfig;
