import type { MetadataRoute } from "next";

const BASE = "https://zenovaapp.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/privacy", "/terms", "/delete-account"].map(
    (path) => ({ url: `${BASE}${path}`, lastModified: new Date() }),
  );
}
