import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { PostMeta } from "@/lib/blog";

export function BlogPostCard({ post }: { post: PostMeta }) {
  const date = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${post.slug}`} className="glow-card group flex h-full flex-col p-6">
      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent"
          >
            {tag}
          </span>
        ))}
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug transition-colors group-hover:text-accent">
        {post.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <Calendar size={13} />
          {date}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={13} />
          {post.readingTime}
        </span>
      </div>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Read more
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
