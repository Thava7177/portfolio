import Link from "next/link";
import { ArrowUp, Mail, Trophy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Container } from "./container";
import { LocalTime } from "./local-time";
import { nav, personal } from "@/data/resume";

const links = [
  { label: "GitHub", href: personal.social.github, icon: GithubIcon },
  { label: "LinkedIn", href: personal.social.linkedin, icon: LinkedinIcon },
  { label: "HackerRank", href: personal.social.hackerrank, icon: Trophy },
  { label: "Email", href: personal.social.email, icon: Mail },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-card-border bg-surface/50">
      <Container className="pb-8 pt-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-semibold tracking-tight">
              {personal.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{personal.tagline}</p>
            <div className="mt-6 flex items-center gap-2">
              {links.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-card-border bg-card text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Sitemap
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="-my-1 inline-block py-1.5 text-muted transition-colors hover:text-foreground">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Local time
            </p>
            <p className="font-mono text-3xl tracking-tight">
              <LocalTime />
            </p>
            <p className="mt-1 text-sm text-muted">Chennai, India · IST</p>
            <a
              href={personal.resumeUrl}
              download
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              Download resume ↓
            </a>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden
          className="pointer-events-none mt-16 select-none whitespace-nowrap text-center font-semibold leading-none tracking-[-0.06em] text-foreground/[0.06] text-[clamp(2.5rem,11vw,9rem)]"
        >
          {personal.name.split(" ")[0].toUpperCase()}
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-card-border pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personal.name}. Built with Next.js &amp; Tailwind.
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full border border-card-border transition-colors group-hover:border-accent group-hover:text-accent">
              <ArrowUp size={12} />
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
