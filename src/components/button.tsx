import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.97]";

const variants = {
  primary:
    "bg-foreground text-background hover:bg-accent hover:text-accent-fg hover:shadow-[0_10px_40px_-10px_var(--accent)]",
  accent:
    "bg-accent text-accent-fg hover:shadow-[0_10px_40px_-8px_var(--accent)] hover:brightness-110",
  ghost:
    "border border-card-border bg-card/60 text-foreground backdrop-blur hover:border-foreground/30 hover:bg-card",
};

type Variant = keyof typeof variants;

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode } & Omit<
  ComponentProps<"a">,
  "href"
>) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const external = /^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf");
  if (external) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
