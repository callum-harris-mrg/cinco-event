"use client";

import { useEffect, useMemo, useState } from "react";

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
};

function getCountdownParts(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  const totalMinutes = Math.floor(diff / (60 * 1000));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes - days * 60 * 24) / 60);
  const minutes = totalMinutes - days * 60 * 24 - hours * 60;
  return { days, hours, minutes };
}

function Card({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-xl bg-[#f84c4c] text-white shadow-md sm:h-28 sm:w-28">
      <div className="text-4xl font-extrabold leading-none sm:text-5xl">
        {value}
      </div>
      <div className="mt-1 text-xs font-semibold tracking-wide opacity-95 sm:text-sm">
        {label}
      </div>
    </div>
  );
}

export function Countdown({ targetIsoUtc }: { targetIsoUtc: string }) {
  const targetMs = useMemo(() => new Date(targetIsoUtc).getTime(), [targetIsoUtc]);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = getCountdownParts(targetMs, nowMs);

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6">
      <Card value={parts.days} label="Days" />
      <Card value={parts.hours} label="Hours" />
      <Card value={parts.minutes} label="Minutes" />
    </div>
  );
}

