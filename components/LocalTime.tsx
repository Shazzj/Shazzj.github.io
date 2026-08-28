"use client";

import { useEffect, useState } from "react";

const FORMAT = new Intl.DateTimeFormat("en-AU", {
  timeZone: "Australia/Melbourne",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/**
 * Melbourne wall clock.
 *
 * Renders nothing on the server and nothing on the first client render — the
 * time is different in both places by definition, and a hydration mismatch on
 * a decorative clock is not worth a `suppressHydrationWarning`. The space it
 * occupies is reserved by the label next to it, so nothing shifts when it
 * arrives.
 */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(FORMAT.format(new Date()));
    update();
    const id = setInterval(update, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums text-text">
      {time ?? "--:--"}
      <span className="text-muted"> AEST</span>
    </span>
  );
}
