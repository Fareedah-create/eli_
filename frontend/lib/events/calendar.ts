import type { EventItem } from "@/types/events";

export const LAGOS_TZ = "Africa/Lagos";

export type DateKey = number; // y*10000 + m*100 + d (m is 0-indexed)

export function toDateKey(y: number, m: number, d: number): DateKey {
  return y * 10000 + m * 100 + d;
}

export function keyToDate(key: DateKey): Date {
  const y = Math.floor(key / 10000);
  const m = Math.floor((key % 10000) / 100);
  const d = key % 100;
  return new Date(Date.UTC(y, m, d));
}

export function keyParts(key: DateKey): { y: number; m: number; d: number } {
  return { y: Math.floor(key / 10000), m: Math.floor((key % 10000) / 100), d: key % 100 };
}

function addDaysToKey(key: DateKey, delta: number): DateKey {
  const date = keyToDate(key);
  date.setUTCDate(date.getUTCDate() + delta);
  return toDateKey(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/** The current calendar date in Africa/Lagos, regardless of server/browser timezone. */
export function getLagosToday(): DateKey {
  return lagosDateKeyFromInstant(new Date().toISOString());
}

/** Converts a UTC instant (ISO string) to its Africa/Lagos calendar date. */
export function lagosDateKeyFromInstant(iso: string): DateKey {
  const date = new Date(iso);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: LAGOS_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const y = Number(parts.find((p) => p.type === "year")?.value);
  const m = Number(parts.find((p) => p.type === "month")?.value) - 1;
  const d = Number(parts.find((p) => p.type === "day")?.value);
  return toDateKey(y, m, d);
}

/**
 * Every calendar day an event occupies, as Africa/Lagos date keys.
 * All-day events use iCal's exclusive end date (the day after the last day),
 * so the last included day is end minus one. Multi-day timed events include
 * both their start and end day.
 */
export function getEventDayKeys(event: EventItem): DateKey[] {
  const startKey = lagosDateKeyFromInstant(event.start);
  let endKey = lagosDateKeyFromInstant(event.end);

  if (event.allDay) {
    endKey = addDaysToKey(endKey, -1);
    if (endKey < startKey) endKey = startKey;
  }

  const keys: DateKey[] = [];
  let cursor = startKey;
  let guard = 0;
  while (cursor <= endKey && guard < 366) {
    keys.push(cursor);
    cursor = addDaysToKey(cursor, 1);
    guard++;
  }
  return keys;
}

export type DayCell = {
  key: DateKey;
  day: number;
  isToday: boolean;
  events: EventItem[];
};

/** Always 42 cells (6 Monday-first weeks), matching the design's fixed-height grid. */
export function buildMonthGrid(year: number, month: number, events: EventItem[], todayKey: DateKey): (DayCell | null)[] {
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const lead = (firstWeekday + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  const byDay = new Map<DateKey, EventItem[]>();
  for (const ev of events) {
    for (const k of getEventDayKeys(ev)) {
      const list = byDay.get(k) ?? [];
      list.push(ev);
      byDay.set(k, list);
    }
  }

  const cells: (DayCell | null)[] = [];
  for (let i = 0; i < 42; i++) {
    const d = i - lead + 1;
    if (d < 1 || d > daysInMonth) {
      cells.push(null);
      continue;
    }
    const key = toDateKey(year, month, d);
    cells.push({ key, day: d, isToday: key === todayKey, events: byDay.get(key) ?? [] });
  }
  return cells;
}

export function getEventsForDay(events: EventItem[], dayKey: DateKey): EventItem[] {
  return events
    .filter((ev) => getEventDayKeys(ev).includes(dayKey))
    .sort((a, b) => a.start.localeCompare(b.start));
}

export function getUpcomingEvents(events: EventItem[], todayKey: DateKey, limit = 3): EventItem[] {
  return events
    .filter((ev) => {
      const dayKeys = getEventDayKeys(ev);
      return dayKeys[dayKeys.length - 1] >= todayKey;
    })
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, limit);
}

export function daysBetweenKeys(fromKey: DateKey, toKey: DateKey): number {
  return Math.round((keyToDate(toKey).getTime() - keyToDate(fromKey).getTime()) / 86400000);
}
