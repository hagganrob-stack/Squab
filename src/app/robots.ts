import type { MetadataRoute } from "next";

/**
 * Squab Connect is an internal platform. Crawlers may fetch pages so they can
 * see the noindex tag and header on every page; there is no sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/search"] }],
  };
}
