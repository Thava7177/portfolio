"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { useMounted } from "@/lib/use-mounted";
import { nav, personal } from "@/data/resume";

export function openCommandPalette() {
  window.dispatchEvent(new Event("open-command-palette"));
}

const sectionIds = nav.map((n) => n.id);

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const visible = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        }
        let best: string | null = null;
        let max = 0;
        for (const [id, r] of visible) {
          if (r > max) {
            best = id;
            max = r;
          }
        }
        setActive(best);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.1, 0.25, 0.5, 1] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(isHome);
  // Only highlight after hydration: static pages like 404.html are served at
  // arbitrary URLs, so a URL-based highlight in the pre-rendered HTML can mismatch.
  const mounted = useMounted();
  const current = !mounted ? null : pathname.startsWith("/blog") ? "blog" : active;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <motion.div
        aria-hidden
        className="absolute left-0 top-0 h-[2px] w-full origin-left bg-accent"
        style={{ scaleX: progress }}
      />
      <div
        className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled || open
            ? "border-card-border bg-background/75 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link
          href="/#home"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2.5 rounded-full pr-2"
          aria-label={`${personal.name}, home`}
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-foreground font-mono text-xs font-semibold text-background transition-colors group-hover:bg-accent group-hover:text-accent-fg">
            {personal.initials}
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:block">
            {personal.name.split(" ")[0]}
            <span className="text-muted">.dev</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const isActive = current === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  isActive ? "text-foreground" : "text-muted hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-card ring-1 ring-card-border"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="hidden h-9 items-center gap-2 rounded-full border border-card-border bg-card/60 pl-3 pr-2 text-xs text-muted transition-colors hover:text-foreground md:inline-flex"
            aria-label="Open command menu"
          >
            Search
            <kbd className="inline-flex items-center gap-0.5 rounded-md border border-card-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
              <Command size={10} />K
            </kbd>
          </button>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden h-9 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-fg sm:inline-flex"
          >
            Let&rsquo;s talk
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-card-border bg-card text-foreground lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-3 top-[4.5rem] rounded-3xl border border-card-border bg-background/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium transition-colors hover:bg-card"
                  >
                    {item.label}
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={personal.resumeUrl}
                  download
                  className="rounded-2xl border border-card-border px-4 py-3 text-center text-sm font-medium"
                >
                  Resume
                </a>
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl bg-accent px-4 py-3 text-center text-sm font-medium text-accent-fg"
                >
                  Let&rsquo;s talk
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
