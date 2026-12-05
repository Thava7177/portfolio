const tech = [
  "React",
  "MapLibre GL",
  "PostGIS",
  "FastAPI",
  "Python",
  "Smallworld Magik",
  "n8n",
  "Django",
  "PostgreSQL",
  "Jenkins",
  "Linux",
  "Docker",
  "LLM Integration",
  "JavaScript",
  "CIM / ICP",
  "Pandas",
];

export function TechMarquee() {
  const row = [...tech, ...tech];
  return (
    <div className="group relative overflow-hidden border-y border-card-border bg-surface/60 py-5 mask-fade-x">
      <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={i}
            aria-hidden={i >= tech.length}
            className="flex items-center gap-10 whitespace-nowrap font-mono text-sm uppercase tracking-[0.18em] text-muted"
          >
            {t}
            <svg width="8" height="8" viewBox="0 0 8 8" className="text-accent" aria-hidden>
              <path d="M4 0 8 4 4 8 0 4Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
