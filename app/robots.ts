import type { MetadataRoute } from "next";
import { INDEXABLE, SITE_ORIGIN } from "../lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // The API is for the website's own forms, not for search results.
    rules: INDEXABLE ? { userAgent: "*", allow: "/", disallow: "/api/" } : { userAgent: "*", disallow: "/" },
    sitemap: new URL("/sitemap.xml", SITE_ORIGIN).href,
    host: SITE_ORIGIN,
  };
}
