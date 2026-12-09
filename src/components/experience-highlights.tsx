"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

/** Phones show the first few highlights with a "Show more" button; larger screens show all. */
const MOBILE_LIMIT = 5;

export function ExperienceHighlights({ items }: { items: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = items.length - MOBILE_LIMIT;

  return (
    <>
      <ul className="divide-y divide-card-border border-y border-card-border">
        {items.map((point, i) => (
          <li
            key={point}
            className={`gap-5 py-4 text-sm leading-relaxed text-muted transition-colors hover:text-foreground ${
              !expanded && i >= MOBILE_LIMIT ? "hidden md:flex" : "flex"
            }`}
          >
            <span className="mt-0.5 font-mono text-[11px] text-accent/80">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex-1">{point}</span>
          </li>
        ))}
      </ul>
      {!expanded && hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-card-border py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent md:hidden"
        >
          Show {hiddenCount} more
          <ChevronDown size={16} />
        </button>
      )}
    </>
  );
}
