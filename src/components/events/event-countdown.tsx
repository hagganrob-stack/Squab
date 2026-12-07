"use client";

import { useEffect, useState } from "react";

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

/** Live countdown to an event: "Starts in 2 days 4 hrs 12 mins", then "On now". */
export function EventCountdown({ startsAt, endsAt, endLabel }: { startsAt: string; endsAt: string; endLabel: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = requestAnimationFrame(tick);
    const id = setInterval(tick, 15_000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
    };
  }, []);

  if (now === null) return null;
  const start = Date.parse(startsAt);
  const end = Date.parse(endsAt);
  if (now >= end) return null;

  if (now >= start) {
    return (
      <div className="rounded-[var(--radius-panel)] bg-ink p-6 text-center text-white shadow-lift">
        <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-squab-300">
          <span className="size-2 animate-pulse rounded-full bg-[#3fbf7f]" /> On now
        </p>
        <p className="mt-2 font-display text-2xl font-extrabold">Drop in until {endLabel}</p>
      </div>
    );
  }

  const left = start - now;
  const units = [
    { label: "days", value: Math.floor(left / DAY) },
    { label: "hours", value: Math.floor((left % DAY) / HOUR) },
    { label: "mins", value: Math.floor((left % HOUR) / MIN) },
  ];

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-ink p-6 text-white shadow-lift">
      <span aria-hidden className="absolute -right-3 -top-4 select-none text-7xl text-white/10">❄</span>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-squab-300">Starts in</p>
      <div className="mt-3 grid grid-cols-3 gap-2" role="timer" aria-live="off">
        {units.map((u) => (
          <div key={u.label} className="rounded-xl bg-white/10 px-2 py-3 text-center ring-1 ring-white/15">
            <span className="block font-display text-3xl font-extrabold tabular-nums text-squab-400">{String(u.value).padStart(2, "0")}</span>
            <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-white/70">{u.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
