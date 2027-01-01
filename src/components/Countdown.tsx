"use client";

import { useEffect, useState } from "react";

const WEDDING = Date.parse("2027-02-02T15:30:00+05:30");

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const count = () => setLeft(Math.max(0, Math.floor((WEDDING - Date.now()) / 1000)));
    const first = setTimeout(count);
    const clock = setInterval(count, 1000);
    return () => { clearTimeout(first); clearInterval(clock); };
  }, []);
  const s = left ?? 0;
  const parts = { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
  return (
    <div className="countdown">
      {Object.entries(parts).map(([unit, n]) => (
        <div key={unit}><b>{left === null ? "--" : String(n).padStart(2, "0")}</b><span>{unit}</span></div>
      ))}
    </div>
  );
}
