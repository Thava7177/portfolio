"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/resume";

function format(tz: string, seconds: boolean) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: seconds ? "2-digit" : undefined,
    hour12: false,
    timeZone: tz,
  }).format(new Date());
}

/** Live clock in the developer's timezone. Renders a placeholder until hydrated. */
export function LocalTime({ seconds = false }: { seconds?: boolean }) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setTime(format(personal.timezone, seconds));
    tick();
    const id = setInterval(tick, seconds ? 1000 : 15000);
    return () => clearInterval(id);
  }, [seconds]);
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ?? (seconds ? "--:--:--" : "--:--")}
    </span>
  );
}
