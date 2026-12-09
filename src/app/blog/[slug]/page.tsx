import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { formatDate } from "@/components/blog-post-card";
import { getAllPosts, getAllSlugs, getPostBySlug, type Post } from "@/lib/blog";
import { personal, siteUrl } from "@/data/resume";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    return {
      title: post.title,
      description: post.excerpt,
      alternates: { canonical: `/blog/${slug}` },
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: "article",
        publishedTime: post.date,
        tags: post.tags,
        images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: post.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.excerpt,
        images: ["/opengraph-image"],
      },
    };
  } catch {
    return {};
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post: Post;
  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  const others = getAllPosts().filter((p) => p.slug !== slug);
  const next = others[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: personal.name, url: siteUrl },
    url: `${siteUrl}/blog/${slug}`,
    keywords: post.tags.join(", "),
  };

  return (
    <article className="relative pb-24 pt-36 sm:pt-44">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[28rem] bg-grid mask-radial opacity-60" />
      <Container className="relative max-w-3xl">
        <Link
          href="/blog"
          className="group -my-2 inline-flex items-center gap-2 py-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
          All posts
        </Link>

        <header className="mt-10 border-b border-card-border pb-10">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-card-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-pretty text-lg text-muted">{post.excerpt}</p>
          <div className="mt-8 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
              {personal.initials}
            </span>
            <div className="text-sm">
              <p className="font-medium">{personal.name}</p>
              <p className="font-mono text-xs text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
              </p>
            </div>
          </div>
        </header>

        <div
          className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-li:marker:text-accent"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {next && (
          <Link
            href={`/blog/${next.slug}`}
            className="card spotlight group mt-16 flex items-center justify-between gap-6 p-6"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                Read next
              </p>
              <p className="mt-2 font-semibold leading-snug transition-colors group-hover:text-accent">
                {next.title}
              </p>
            </div>
            <ArrowRight
              size={18}
              className="shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-accent"
            />
          </Link>
        )}
      </Container>
    </article>
  );
}
