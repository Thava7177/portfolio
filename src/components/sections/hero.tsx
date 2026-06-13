"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { personal } from "@/data/resume";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-card-border/80"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl animate-blob"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-accent-2/30 blur-3xl animate-blob"
        style={{ animationDelay: "4s" }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:py-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-card-border bg-card px-4 py-1.5 text-xs font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to new opportunities
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&rsquo;m{" "}
            <span className="text-gradient">{personal.name}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-muted sm:text-xl">
            {personal.title}
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted lg:mx-0">
            {personal.tagline}
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted lg:justify-start">
            <MapPin size={16} className="text-accent" />
            {personal.location}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-transform hover:scale-105"
            >
              View Projects
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-card-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Mail size={16} />
              Contact Me
            </Link>
            <a
              href={personal.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-card-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Download size={16} />
              Resume
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
            <a
              href={personal.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-card-border text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-card-border text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={personal.social.email}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-card-border text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Mail size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="relative shrink-0"
        >
          <div className="relative h-48 w-48 sm:h-64 sm:w-64 lg:h-80 lg:w-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent to-accent-2 opacity-70 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-card shadow-2xl">
              <Image
                src={personal.profileImage}
                alt={personal.name}
                fill
                priority
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 192px"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
