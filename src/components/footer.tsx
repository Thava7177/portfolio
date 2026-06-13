import { Mail, Trophy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Container } from "./container";
import { personal } from "@/data/resume";

const links = [
  { label: "GitHub", href: personal.social.github, icon: GithubIcon },
  { label: "LinkedIn", href: personal.social.linkedin, icon: LinkedinIcon },
  { label: "HackerRank", href: personal.social.hackerrank, icon: Trophy },
  { label: "Email", href: personal.social.email, icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-card-border/80">
      <Container className="flex flex-col items-center gap-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-sm font-semibold">{personal.name}</p>
          <p className="text-sm text-muted">{personal.title}</p>
        </div>

        <div className="flex items-center gap-3">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-card-border text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
