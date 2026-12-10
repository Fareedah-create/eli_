import type { EventItem } from "@/types/events";
import { LAGOS_TZ, type DateKey, keyToDate } from "./calendar";

export function formatEventTimeRange(event: EventItem): string {
  if (event.allDay) return "All day";
  const timeFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: LAGOS_TZ,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${timeFmt.format(new Date(event.start))} to ${timeFmt.format(new Date(event.end))}`;
}

export function formatDayHeading(key: DateKey): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(keyToDate(key));
}

export function formatMonthLabel(year: number, month: number): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  }).format(new Date(Date.UTC(year, month, 1)));
}

export function formatCountdown(daysFromToday: number): string {
  if (daysFromToday <= 0) return "today";
  if (daysFromToday === 1) return "tomorrow";
  return `in ${daysFromToday} days`;
}

export function formatShortDateParts(key: DateKey): { weekday: string; day: string; month: string } {
  const date = keyToDate(key);
  const weekday = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short" }).format(date);
  const month = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "short" }).format(date);
  return { weekday: weekday.toUpperCase(), day: String(date.getUTCDate()), month: month.toUpperCase() };
}

/** A prefilled "add to Google Calendar" link for one event — what "Save the date" opens. */
export function buildGoogleCalendarLink(event: EventItem): string {
  const stamp = (iso: string) => {
    const d = new Date(iso);
    const pad = (n: number) => String(n).padStart(2, "0");
    const datePart = `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
    return event.allDay ? datePart : `${datePart}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
  };

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${stamp(event.start)}/${stamp(event.end)}`,
    details: event.description,
  });
  if (event.location) params.set("location", event.location);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
