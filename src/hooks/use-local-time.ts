import { useSyncExternalStore } from "react";

export type LocalTime = {
  hours: string;
  minutes: string;
  seconds: string;
};

function subscribeToSeconds(onTick: () => void): () => void {
  const interval = window.setInterval(onTick, 1000);
  return () => window.clearInterval(interval);
}

// Building an Intl.DateTimeFormat is expensive and React reads the snapshot on every render, so reuse one per time zone
const timeFormatters = new Map<string, Intl.DateTimeFormat>();

function getTimeFormatter(timeZone: string): Intl.DateTimeFormat {
  const cached = timeFormatters.get(timeZone);
  if (cached) return cached;

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  timeFormatters.set(timeZone, formatter);
  return formatter;
}

function formatTime(timeZone: string): string {
  return getTimeFormatter(timeZone).format(new Date());
}

export function useLocalTime(timeZone: string): LocalTime | null {
  const time = useSyncExternalStore(
    subscribeToSeconds,
    () => formatTime(timeZone),
    () => null,
  );
  if (!time) return null;

  const [hours, minutes, seconds] = time.split(":");
  return { hours, minutes, seconds };
}
