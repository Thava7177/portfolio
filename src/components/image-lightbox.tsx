"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ReactNode } from "react";

type Slide = { src: string; alt: string };

const GalleryContext = createContext<{ open: (src: string) => void } | null>(null);

/** Wrap a group of <LightboxTrigger>s to get a navigable gallery (← / → / Esc). */
export function LightboxGallery({ slides, children }: { slides: Slide[]; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);

  const open = useCallback(
    (src: string) => {
      const i = slides.findIndex((s) => s.src === src);
      setIndex(i === -1 ? 0 : i);
    },
    [slides]
  );
  const close = () => setIndex(null);
  const step = useCallback(
    (d: number) =>
      setIndex((i) => (i === null ? i : (i + d + slides.length) % slides.length)),
    [slides.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, step]);

  const slide = index !== null ? slides[index] : null;

  return (
    <GalleryContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {slide && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={slide.alt}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X size={20} />
            </button>
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
            <motion.figure
              key={slide.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-full w-full max-w-3xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={1100}
                height={1500}
                className="h-auto max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-sm text-white/80">
                {slide.alt}
                <span className="ml-3 font-mono text-xs text-white/50">
                  {index! + 1} / {slides.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </GalleryContext.Provider>
  );
}

export function LightboxTrigger({
  src,
  alt,
  className = "",
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  children: ReactNode;
}) {
  const ctx = useContext(GalleryContext);
  return (
    <button
      type="button"
      onClick={() => ctx?.open(src)}
      className={`block cursor-zoom-in text-left ${className}`}
      aria-label={`View ${alt}`}
    >
      {children}
    </button>
  );
}
