import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/resume";
import { getAllSlugs } from "@/lib/blog";

export const dynamic = "force-static";


export default function sitemap(): MetadataRoute.Sitemap {
  const postEntries: MetadataRoute.Sitemap = getAllSlugs().map((slug) => ({
    url: `${siteUrl}/blog/${slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date(),
      priority: 0.8,
    },
    ...postEntries,
  ];
}
