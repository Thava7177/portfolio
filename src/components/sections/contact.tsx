"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { personal } from "@/data/resume";

type Status = "idle" | "loading" | "success" | "error";

const initialForm = { name: "", email: "", subject: "", message: "" };

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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

  return (
    <section id="contact" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a role, project, or question in mind? My inbox is open — I usually reply within a day or two."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <AnimatedSection className="space-y-4">
            <a
              href={personal.social.email}
              className="glow-card flex items-center gap-4 p-5"
            >
              <div className="rounded-xl bg-accent/10 p-3 text-accent">
                <Mail size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm text-muted">Email</p>
                <p className="truncate font-medium">{personal.email}</p>
              </div>
            </a>

            <a href={`tel:${personal.phone}`} className="glow-card flex items-center gap-4 p-5">
              <div className="rounded-xl bg-accent/10 p-3 text-accent">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm text-muted">Phone</p>
                <p className="font-medium">{personal.phone}</p>
              </div>
            </a>

            <div className="glow-card flex items-center gap-4 p-5">
              <div className="rounded-xl bg-accent/10 p-3 text-accent">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm text-muted">Location</p>
                <p className="font-medium">{personal.location}</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="glow-card space-y-4 p-6 sm:p-8"
            >
              <input type="hidden" name="form-name" value="contact" />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-card-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-card-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-card-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="Job opportunity, collaboration, etc."
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-lg border border-card-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="Tell me a bit about the role or project..."
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-transform hover:scale-[1.02] disabled:opacity-60 sm:w-auto"
              >
                <Send size={16} />
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="text-sm font-medium text-emerald-500">
                  Thanks for reaching out! I&rsquo;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm font-medium text-red-500">
                  Something went wrong. Please email me directly at {personal.email}.
                </p>
              )}
            </form>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
