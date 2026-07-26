import type { MetadataRoute } from "next";
import { getCategories } from "@/data";

const baseUrl = "https://example.com"; // {{TODO: confirm with client — production domain}}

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
