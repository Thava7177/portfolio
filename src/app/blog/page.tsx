import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { BlogPostCard } from "@/components/blog-post-card";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on GIS web development, workflow automation with n8n, and AI-assisted tooling — written from real project experience.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Blog"
          title="Writing on GIS, automation & full-stack development"
          description="Notes from real projects — building public GIS web apps, automating workflows with n8n, and working with Smallworld Magik."
        />

        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted">More posts coming soon.</p>
        )}
      </Container>
    </section>
  );
}
