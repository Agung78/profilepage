"use client";

import { useEffect, useState } from "react";

const BALI_UTC_OFFSET_MIN = 480; // WITA (Asia/Makassar) is UTC+8 year-round, no DST.

function formatBaliSnapshot(now: Date) {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Makassar",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);

  const visitorOffsetMin = -now.getTimezoneOffset();
  const diffMin = BALI_UTC_OFFSET_MIN - visitorOffsetMin;

  let delta: string;
  if (diffMin === 0) {
    delta = "Same time as you";
  } else {
    const absHours = Math.abs(diffMin) / 60;
    const hoursLabel = Number.isInteger(absHours)
      ? `${absHours}h`
      : `${absHours.toFixed(1).replace(/\.0$/, "")}h`;
    delta = diffMin > 0 ? `${hoursLabel} ahead of you` : `${hoursLabel} behind you`;
  }

  return { time, delta };
}

/**
 * Live local time in Bali (Asia/Makassar, WITA / UTC+8) with exact offset
 * relative to the visitor's timezone. Hydration-safe (renders static fallback
 * until mount) and minute-aligned; pauses cleanly while the tab is hidden.
 */
export function BaliClock({
  variant = "ledger",
  className = "",
}: {
  variant?: "ledger" | "inline";
  className?: string;
}) {
  const [snapshot, setSnapshot] = useState<{ time: string; delta: string } | null>(
    null
  );

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const clearTimer = () => {
      if (timer !== undefined) {
        clearTimeout(timer);
        timer = undefined;
      }
    };

    const syncAndSchedule = () => {
      clearTimer();
      if (document.hidden) return;
      const now = new Date();
      setSnapshot(formatBaliSnapshot(now));
      const msToNextMinute =
        (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;
      timer = setTimeout(syncAndSchedule, msToNextMinute);
    };

    const onVisibilityChange = () => {
      if (document.hidden) clearTimer();
      else syncAndSchedule();
    };

    syncAndSchedule();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clearTimer();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (variant === "inline") {
    return (
      <span className={`tabular ${className}`}>
        {snapshot ? `${snapshot.time} WITA` : "WITA, UTC+8"}
      </span>
    );
  }

  return (
    <p className={`font-mono text-xs text-mute tabular ${className}`}>
      {snapshot ? `${snapshot.time} WITA · ${snapshot.delta}` : "WITA (UTC+8)"}
    </p>
  );
}
