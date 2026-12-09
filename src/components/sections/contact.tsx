"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Mail, Phone, Send, Trophy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { TopoBackground } from "@/components/topo-background";
import { personal } from "@/data/resume";

type Status = "idle" | "loading" | "success" | "error";

const initialForm = { name: "", email: "", subject: "", message: "" };

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

const inputCls =
  "peer w-full rounded-xl border border-card-border bg-background/60 px-4 pb-2.5 pt-6 text-sm outline-none transition-colors placeholder-transparent focus:border-accent focus-visible:outline-none focus:ring-4 focus:ring-accent/10 focus:bg-background";
const labelCls =
  "pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent";

const channels = [
  { label: "LinkedIn", href: personal.social.linkedin, Icon: LinkedinIcon, handle: "in/thavamurugan-m" },
  { label: "GitHub", href: personal.social.github, Icon: GithubIcon, handle: "@Thava7177" },
  { label: "HackerRank", href: personal.social.hackerrank, Icon: Trophy, handle: "thavamurugan7177" },
  { label: "Phone", href: `tel:${personal.phone.replace(/\s/g, "")}`, Icon: Phone, handle: personal.phone },
];

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Netlify Forms only exists on the deployed site. Locally the dev server answers
    // 200 OK and the message goes nowhere, so don't pretend it was sent.
    if (process.env.NODE_ENV === "development") {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...form }),
      });
      if (!response.ok) throw new Error("Form submission failed");
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
    } catch {
      window.location.href = personal.social.email;
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden border-t border-card-border">
      <TopoBackground className="absolute inset-0 h-full w-full opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      />
      <Container className="relative">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <p className="mb-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted">
            <span className="text-accent">07</span>
            <span className="h-px w-8 bg-card-border" />
            Contact
          </p>
          <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Got a role or project?{" "}
            <em className="font-serif font-normal italic text-accent">Let&rsquo;s talk.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-muted sm:text-lg">
            I&rsquo;m open to full-time roles, freelance GIS / web work and interesting
            collaborations. I usually reply within a day.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={personal.social.email}
              className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-foreground py-3 pl-4 pr-3 text-[13px] font-medium text-background transition-all hover:bg-accent hover:text-accent-fg sm:gap-3 sm:pl-5 sm:text-base"
            >
              <Mail size={18} className="shrink-0" />
              <span className="truncate">{personal.email}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-background/15">
                <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
              </span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-14 items-center gap-2 rounded-full border border-card-border bg-card/70 px-5 text-sm font-medium backdrop-blur transition-colors hover:border-foreground/30"
              aria-live="polite"
            >
              {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
              {copied ? "Copied!" : "Copy email"}
            </button>
          </div>
        </AnimatedSection>

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 lg:grid-cols-[1fr_1.6fr]">
          <AnimatedSection className="grid content-start gap-3">
            {channels.map(({ label, href, Icon, handle }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="card spotlight group flex items-center gap-4 p-4 transition-transform hover:-translate-y-0.5"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-card-border bg-surface text-foreground transition-colors group-hover:text-accent">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{label}</span>
                  <span className="block truncate font-mono text-xs text-muted">{handle}</span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </a>
            ))}
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="card relative space-y-3 overflow-hidden p-6 sm:p-8"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don&rsquo;t fill this out: <input name="bot-field" />
                </label>
              </p>

              <div className="mb-2 flex items-center justify-between">
                <p className="font-medium">Send a message</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  ~1 day reply
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="relative">
                  <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={handleChange} placeholder="Name" className={inputCls} />
                  <label htmlFor="name" className={labelCls}>Name</label>
                </div>
                <div className="relative">
                  <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={handleChange} placeholder="Email" className={inputCls} />
                  <label htmlFor="email" className={labelCls}>Email</label>
                </div>
              </div>
              <div className="relative">
                <input id="subject" name="subject" type="text" required value={form.subject} onChange={handleChange} placeholder="Subject" className={inputCls} />
                <label htmlFor="subject" className={labelCls}>Subject: job, project, collaboration…</label>
              </div>
              <div className="relative">
                <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Message" className={`${inputCls} resize-none`} />
                <label htmlFor="message" className={labelCls}>Message</label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs text-muted">
                  {status === "error" ? (
                    <span className="text-red-500">
                      {process.env.NODE_ENV === "development"
                        ? "Dev mode: the form only sends on the live Netlify site."
                        : `Something went wrong. Email me directly at ${personal.email}.`}
                    </span>
                  ) : (
                    "Your details are only used to reply to you."
                  )}
                </p>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-all hover:shadow-[0_10px_40px_-8px_var(--accent)] disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Send size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  )}
                  {status === "loading" ? "Sending…" : "Send message"}
                </button>
              </div>

              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-card p-8 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    >
                      <CheckCircle2 size={44} className="text-accent" />
                    </motion.span>
                    <p className="text-lg font-semibold">Message sent. Thank you!</p>
                    <p className="text-sm text-muted">I&rsquo;ll get back to you soon.</p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-2 text-sm text-accent hover:underline"
                    >
                      Send another
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
