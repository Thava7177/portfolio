import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { Accent, SectionHeading } from "@/components/section-heading";
import { BlogPostCard } from "@/components/blog-post-card";
import { ButtonLink } from "@/components/button";
import { getAllPosts } from "@/lib/blog";

export function BlogPreview() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="section-padding relative border-t border-card-border">
      <Container>
        <SectionHeading
          index="06"
          eyebrow="Writing"
          title={
            <>
              Notes from <Accent>the field</Accent>.
            </>
          }
          description="What I learn building GIS apps, automations and spatial pipelines, written down."
          action={
            <ButtonLink href="/blog" variant="ghost">
              All posts
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
          }
        />

        <div className={`grid gap-4 ${posts.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {posts.map((post, i) => (
            <AnimatedSection key={post.slug} delay={i * 0.08}>
              <BlogPostCard post={post} />
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
