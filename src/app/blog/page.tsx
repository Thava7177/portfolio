import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { Accent, SectionHeading } from "@/components/section-heading";
import { BlogPostCard, formatDate } from "@/components/blog-post-card";
import { AnimatedSection } from "@/components/animated-section";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on GIS web development, workflow automation with n8n, and AI-assisted tooling, written from real project experience.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog",
    description:
      "Notes on GIS web development, workflow automation with n8n, and AI-assisted tooling, written from real project experience.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const [latest, ...rest] = posts;

  return (
    <section className="relative pb-24 pt-36 sm:pt-44">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[32rem] bg-grid mask-radial opacity-70" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Blog"
          title={
            <>
              Writing on GIS, automation &amp; <Accent>full-stack</Accent> development.
            </>
          }
          description="Notes from real projects: building public GIS web apps, automating workflows with n8n, and working with Smallworld Magik."
        />

        {latest ? (
          <>
            <AnimatedSection>
              <Link
                href={`/blog/${latest.slug}`}
                className="card spotlight group mb-4 grid gap-6 p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-end"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                    Latest · {formatDate(latest.date)} · {latest.readingTime}
                  </p>
                  <h2 className="mt-4 max-w-2xl text-balance text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent sm:text-4xl">
                    {latest.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-pretty text-muted">{latest.excerpt}</p>
                </div>
                <span className="grid h-14 w-14 place-items-center rounded-full border border-card-border transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                  <ArrowUpRight size={22} />
                </span>
              </Link>
            </AnimatedSection>
            <div className={`grid gap-4 md:grid-cols-2 ${rest.length > 2 ? "lg:grid-cols-3" : ""}`}>
              {rest.map((post, i) => (
                <AnimatedSection key={post.slug} delay={i * 0.06}>
                  <BlogPostCard post={post} />
                </AnimatedSection>
              ))}
            </div>
          </>
        ) : (
          <p className="text-muted">More posts coming soon.</p>
        )}
      </Container>
    </section>
  );
}
