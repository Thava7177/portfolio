import type { ReactNode } from "react";
import { AnimatedSection } from "./animated-section";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <AnimatedSection className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
      <div className="max-w-2xl">
        <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted">
          {index && <span className="text-accent">{index}</span>}
          <span className="h-px w-8 bg-card-border" />
          {eyebrow}
        </p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        )}
      </div>
      {action}
    </AnimatedSection>
  );
}

/** Serif-italic accent used inside headings, e.g. <Accent>built</Accent>. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic text-accent">{children}</em>;
}
