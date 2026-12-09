import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/resume";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";


export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    priority: 0.6,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: posts[0] ? new Date(posts[0].date) : new Date(),
      priority: 0.8,
    },
    ...postEntries,
  ];
}
