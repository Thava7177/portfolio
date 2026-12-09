"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { ButtonLink } from "@/components/button";
import { LocalTime } from "@/components/local-time";
import { TopoBackground } from "@/components/topo-background";
import { TechMarquee } from "@/components/tech-marquee";
import { personal } from "@/data/resume";

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length, reduce]);
  return (
    <span className="relative inline-grid align-bottom">
      {/* Invisible longest word reserves width so the line doesn't jump. */}
      <span className="invisible col-start-1 row-start-1 font-serif italic">
        {words.reduce((a, b) => (a.length > b.length ? a : b))}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "60%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-60%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease }}
          className="col-start-1 row-start-1 font-serif font-normal italic text-accent"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Crosshair + live lat/long readout that follows the cursor — a nod to GIS map viewers. */
function useMapCursor(ref: React.RefObject<HTMLElement | null>) {
  const coordRef = useRef<HTMLSpanElement>(null);
  const crossRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const { lat, lng } = personal.coordinates;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const nx = x / r.width - 0.5;
      const ny = y / r.height - 0.5;
      if (coordRef.current) {
        const la = lat - ny * 0.12;
        const ln = lng + nx * 0.2;
        coordRef.current.textContent = `${la.toFixed(4)}° N  ${ln.toFixed(4)}° E`;
      }
      if (crossRef.current) {
        crossRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        crossRef.current.style.opacity = "1";
      }
    };
    const onLeave = () => {
      if (crossRef.current) crossRef.current.style.opacity = "0";
      if (coordRef.current)
        coordRef.current.textContent = `${lat.toFixed(4)}° N  ${lng.toFixed(4)}° E`;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
  return { coordRef, crossRef };
}

function FeatureInspector() {
  const rows: [string, React.ReactNode][] = [
    ["name", personal.name],
    ["role", "GIS & Web Developer"],
    ["org", "RedPlanet Spatial"],
    ["based", "Chennai, IN"],
    [
      "local",
      <span key="t" className="inline-flex items-center gap-1.5">
        <LocalTime /> IST
      </span>,
    ],
    [
      "status",
      <span key="s" className="inline-flex items-center gap-1.5 text-accent">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        open_to_work
      </span>,
    ],
  ];

  return (
    <div className="relative w-full max-w-[22rem]">
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent/20 opacity-60 blur-3xl"
      />
      <div className="card overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between border-b border-card-border px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-card-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-card-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-card-border" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
            feature_inspector
          </p>
        </div>

        <div className="relative aspect-[5/4] overflow-hidden bg-surface">
          <Image
            src={personal.profileImage}
            alt={`Portrait of ${personal.name}`}
            fill
            priority
            sizes="352px"
            className="object-cover object-[50%_25%] grayscale-[15%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          {/* Map-pin marker */}
          <div className="absolute bottom-3 left-4 flex items-center gap-2 rounded-full border border-card-border bg-card/85 px-3 py-1.5 backdrop-blur">
            <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden className="text-accent-2">
              <path
                d="M6 0a6 6 0 0 0-6 6c0 4.5 6 8 6 8s6-3.5 6-8a6 6 0 0 0-6-6Zm0 8.2A2.2 2.2 0 1 1 6 3.8a2.2 2.2 0 0 1 0 4.4Z"
                fill="currentColor"
              />
            </svg>
            <span className="font-mono text-[10px] tracking-wider text-foreground">
              {personal.coordinates.lat.toFixed(4)}, {personal.coordinates.lng.toFixed(4)}
            </span>
          </div>
        </div>

        <dl className="divide-y divide-card-border font-mono text-xs">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4 px-4 py-2.5">
              <dt className="text-muted">{k}</dt>
              <dd className="truncate text-right text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { coordRef, crossRef } = useMapCursor(sectionRef);
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden">
      {/* Background: grid + contours + glow */}
      <div aria-hidden className="absolute inset-0 bg-grid mask-radial opacity-70" />
      <TopoBackground className="absolute inset-0 h-full w-full animate-drift" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-accent/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent-2/10 blur-[120px]"
      />

      {/* Cursor crosshair */}
      <div
        ref={crossRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-0 hidden opacity-0 transition-opacity duration-300 md:block"
      >
        <div className="absolute -left-[100vw] top-0 h-px w-[200vw] bg-gradient-to-r from-transparent via-accent/25 to-transparent" />
        <div className="absolute -top-[100vh] left-0 h-[200vh] w-px bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
        <div className="absolute -left-2 -top-2 h-4 w-4 rounded-full border border-accent/70" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:min-h-[min(100svh,980px)] lg:grid-cols-[1.4fr_1fr] lg:pb-24">
        <div>
          <motion.a
            {...fadeUp(0)}
            href="#contact"
            className="group mb-8 inline-flex items-center gap-2.5 rounded-full border border-card-border bg-card/70 py-1.5 pl-1.5 pr-4 text-xs text-muted backdrop-blur transition-colors hover:text-foreground"
          >
            <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
              {personal.available ? "Available" : "Busy"}
            </span>
            Open to full-time roles &amp; freelance
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </motion.a>

          <motion.h1
            {...fadeUp(0.08)}
            className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem]"
          >
            {/* Phones & tablets: face + name up front, since the portrait card is below the fold. */}
            <span className="mb-6 flex items-center gap-3.5 lg:hidden">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/70 ring-offset-2 ring-offset-background">
                <Image
                  src={personal.profileImage}
                  alt=""
                  fill
                  priority
                  sizes="56px"
                  className="object-cover object-[50%_25%]"
                />
              </span>
              <span className="block">
                <span className="block text-lg font-semibold tracking-tight text-foreground">
                  {personal.name}
                </span>
                <span className="block font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-muted">
                  GIS &amp; Full-Stack Developer
                </span>
              </span>
            </span>
            <span className="mb-6 hidden font-mono text-sm font-normal uppercase tracking-[0.22em] text-muted lg:block">
              {personal.name}
              <span className="mx-2 text-accent">/</span>
              GIS &amp; Full-Stack Developer
            </span>
            <span className="block">I design &amp; build</span>
            <span className="block">
              <RotatingWord words={personal.roles} />
            </span>
            <span className="block text-muted">for the real world.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            Junior developer at{" "}
            <span className="text-foreground">RedPlanet Spatial Solutions</span>, shipping
            utility-network platforms, spatial data pipelines and AI-assisted automation for
            enterprise clients.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#projects" variant="primary">
              View my work
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
            </ButtonLink>
            <ButtonLink href={personal.resumeUrl} variant="ghost" download>
              <Download size={16} />
              Resume
            </ButtonLink>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: personal.social.github, label: "GitHub", Icon: GithubIcon },
                { href: personal.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                { href: personal.social.email, label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-card hover:text-foreground"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="flex justify-center lg:justify-end"
        >
          <FeatureInspector />
        </motion.div>

        {/* Map HUD readout */}
        <div className="pointer-events-none absolute bottom-6 left-5 hidden items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:left-8 lg:flex">
          <span className="flex items-center gap-2">
            <span className="h-px w-6 bg-muted/50" />
            <span ref={coordRef}>
              {personal.coordinates.lat.toFixed(4)}° N {personal.coordinates.lng.toFixed(4)}° E
            </span>
          </span>
          <span className="text-card-border">|</span>
          <span>EPSG:4326</span>
        </div>
        <a
          href="#about"
          className="absolute bottom-6 right-5 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground sm:right-8 lg:flex"
        >
          Scroll
          <motion.span
            animate={reduce ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <ArrowDown size={12} />
          </motion.span>
        </a>
      </div>

      <TechMarquee />
    </section>
  );
}
