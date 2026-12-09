"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  CornerDownLeft,
  Download,
  FileText,
  Hash,
  Mail,
  Moon,
  Search,
  Trophy,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { nav, personal } from "@/data/resume";

type Item = {
  id: string;
  label: string;
  group: string;
  icon: React.ElementType;
  hint?: string;
  run: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setIndex(0);
  }, []);

  const items: Item[] = useMemo(
    () => [
      ...nav.map((n) => ({
        id: `nav-${n.id}`,
        label: n.label,
        group: "Navigate",
        icon: n.id === "blog" ? FileText : Hash,
        run: () => router.push(n.href),
      })),
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        icon: Copy,
        hint: personal.email,
        run: () => {
          navigator.clipboard
            ?.writeText(personal.email)
            .then(() => setToast("Email copied to clipboard"))
            .catch(() => setToast(personal.email));
        },
      },
      {
        id: "resume",
        label: "Download resume",
        group: "Actions",
        icon: Download,
        hint: "PDF",
        run: () => {
          const a = document.createElement("a");
          a.href = personal.resumeUrl;
          a.download = "";
          a.click();
        },
      },
      {
        id: "theme",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`,
        group: "Actions",
        icon: Moon,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "email",
        label: "Send an email",
        group: "Connect",
        icon: Mail,
        run: () => {
          window.location.href = personal.social.email;
        },
      },
      {
        id: "github",
        label: "GitHub",
        group: "Connect",
        icon: GithubIcon,
        run: () => window.open(personal.social.github, "_blank", "noopener"),
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        group: "Connect",
        icon: LinkedinIcon,
        run: () => window.open(personal.social.linkedin, "_blank", "noopener"),
      },
      {
        id: "hackerrank",
        label: "HackerRank",
        group: "Connect",
        icon: Trophy,
        run: () => window.open(personal.social.hackerrank, "_blank", "noopener"),
      },
    ],
    [router, resolvedTheme, setTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) =>
      `${i.label} ${i.group} ${i.hint ?? ""}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const runItem = (item: Item) => {
    close();
    item.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[index]) {
      e.preventDefault();
      runItem(filtered[index]);
    }
  };

  const groups = [...new Set(filtered.map((i) => i.group))];

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={onKeyDown}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-card-border bg-card shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-card-border px-4">
                <Search size={16} className="text-muted" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setIndex(0);
                  }}
                  placeholder="Type a command or search…"
                  className="h-14 flex-1 bg-transparent text-sm outline-none placeholder:text-muted focus-visible:outline-none"
                  aria-label="Search commands"
                />
                <kbd className="rounded-md border border-card-border px-1.5 py-0.5 font-mono text-[10px] text-muted">
                  ESC
                </kbd>
              </div>
              <div className="max-h-[50vh] overflow-y-auto p-2">
                {filtered.length === 0 && (
                  <p className="px-3 py-8 text-center text-sm text-muted">No results.</p>
                )}
                {groups.map((g) => (
                  <div key={g} className="mb-1">
                    <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                      {g}
                    </p>
                    {filtered
                      .filter((i) => i.group === g)
                      .map((item) => {
                        const i = filtered.indexOf(item);
                        const Icon = item.icon;
                        const selected = i === index;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseMove={() => setIndex(i)}
                            onClick={() => runItem(item)}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                              selected ? "bg-accent/10 text-foreground" : "text-muted"
                            }`}
                          >
                            <Icon size={16} className={selected ? "text-accent" : ""} />
                            <span className="flex-1">{item.label}</span>
                            {item.hint && (
                              <span className="hidden truncate font-mono text-xs text-muted sm:block">
                                {item.hint}
                              </span>
                            )}
                            {selected &&
                              (item.group === "Navigate" ? (
                                <ArrowRight size={14} className="text-accent" />
                              ) : (
                                <CornerDownLeft size={14} className="text-accent" />
                              ))}
                          </button>
                        );
                      })}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 16, x: "-50%" }}
            className="fixed bottom-6 left-1/2 z-[160] rounded-full border border-card-border bg-card px-4 py-2 text-sm shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
