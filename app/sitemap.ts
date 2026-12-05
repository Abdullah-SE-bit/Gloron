import type { MetadataRoute } from "next";
import { projects } from "../lib/projects";
import { SITE_ORIGIN } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/services",
    "/work",
    ...projects.map(({ slug }) => `/work/${slug}`),
    "/about",
    "/faq",
    "/contact",
    "/consultation",
    "/plan",
    "/privacy",
    "/terms",
    "/cookies",
  ].map((path) => ({ url: new URL(path, SITE_ORIGIN).href }));
}
