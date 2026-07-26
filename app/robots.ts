import type { MetadataRoute } from "next";

const baseUrl = "https://example.com"; // {{TODO: confirm with client — production domain}}

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
