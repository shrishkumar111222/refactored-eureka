import type { MetadataRoute } from "next";
import { getCategories } from "@/data";

// This showcase is hosted on GitHub Pages; swap to the client's real
// production domain when this goes live under its own name.
const baseUrl = "https://shrishkumar111222.github.io/refactored-eureka";

export default function sitemap(): MetadataRoute.Sitemap {
  const categoryRoutes = getCategories().map((c) => ({
    url: `${baseUrl}/category/${c.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
    { url: `${baseUrl}/privacy`, lastModified: new Date() },
    ...categoryRoutes,
  ];
}
