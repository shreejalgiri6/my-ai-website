"use client";

import { useEffect, useState } from "react";

function formatKathmandu(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Kathmandu",
  }).format(date);
}

export default function LiveStatus() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatKathmandu(new Date()));
    const id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-foreground-soft">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-bright opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-bright" />
      </span>
      Kathmandu · {time ?? "--:--:--"}
    </div>
  );
}
