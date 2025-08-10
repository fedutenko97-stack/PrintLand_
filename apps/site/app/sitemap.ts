import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://printland.local";
  return [
    { url: base + "/", lastModified: new Date() },
    { url: base + "/blog/demo", lastModified: new Date() },
    { url: base + "/product/demo", lastModified: new Date() },
  ];
}
