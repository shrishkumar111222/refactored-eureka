import type { MetadataRoute } from "next";

// This showcase is hosted on GitHub Pages; swap to the client's real
// production domain when this goes live under its own name.
const baseUrl = "https://shrishkumar111222.github.io/refactored-eureka";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
