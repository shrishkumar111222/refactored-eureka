/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // No external image domains — all imagery ships from /public until
    // the client supplies real product/shop photography.
    remotePatterns: [],
    // Trusted, locally-authored placeholder SVGs only — no user/remote SVG input.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
  },
};

module.exports = nextConfig;
