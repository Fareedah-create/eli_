import ical, { type VEvent } from "node-ical";
import type { EventCategory, EventItem } from "@/types/events";
import { sampleEvents } from "@/api/mock/events";

const EXPAND_WINDOW_PAST_DAYS = 90;
const EXPAND_WINDOW_FUTURE_DAYS = 365;

function textValue(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object" && "val" in (value as Record<string, unknown>)) {
    const val = (value as { val: unknown }).val;
    return typeof val === "string" ? val : String(val ?? "");
  }
  return String(value);
}

const CATEGORY_BY_PREFIX: Record<string, EventCategory> = {
  workshop: "workshop",
  talk: "talk",
  hangout: "hangout",
};

/** "[Workshop] Design sprint" -> { category: "workshop", title: "Design sprint" }. Defaults to Workshop. */
function parseCategoryAndTitle(rawTitle: string): { category: EventCategory; title: string } {
  const match = rawTitle.match(/^\s*\[([A-Za-z]+)]\s*/);
  if (match) {
    const category = CATEGORY_BY_PREFIX[match[1].toLowerCase()] ?? "workshop";
    return { category, title: rawTitle.slice(match[0].length).trim() };
  }
  return { category: "workshop", title: rawTitle.trim() };
}

/** Pulls the first "Register: <url>" line out of the description; strips it and the prefix from what's displayed. */
function parseDescriptionAndRegisterUrl(rawDescription: string): { description: string; rsvpUrl?: string } {
  const unescaped = rawDescription.replace(/\\n/g, "\n").replace(/\\,/g, ",").replace(/\\;/g, ";");
  const lines = unescaped.split("\n");
  let rsvpUrl: string | undefined;
  const kept: string[] = [];
  for (const line of lines) {
    const match = !rsvpUrl ? line.match(/^\s*Register:\s*(.+)$/i) : null;
    if (match) {
      rsvpUrl = match[1].trim();
      continue;
    }
    kept.push(line);
  }
  return { description: kept.join("\n").trim(), rsvpUrl };
}

function toEventItem(
  id: string,
  rawTitle: string,
  start: Date,
  end: Date,
  allDay: boolean,
  location: string,
  rawDescription: string,
): EventItem {
  const { category, title } = parseCategoryAndTitle(rawTitle);
  const { description, rsvpUrl } = parseDescriptionAndRegisterUrl(rawDescription);
  return {
    id,
    title,
    category,
    start: start.toISOString(),
    end: end.toISOString(),
    allDay,
    location: location || undefined,
    description,
    rsvpUrl,
  };
}

async function parseIcsText(icsText: string): Promise<EventItem[]> {
  const data = await ical.async.parseICS(icsText);
  const now = new Date();
  const from = new Date(now.getTime() - EXPAND_WINDOW_PAST_DAYS * 86400000);
  const to = new Date(now.getTime() + EXPAND_WINDOW_FUTURE_DAYS * 86400000);

  const items: EventItem[] = [];
  for (const component of Object.values(data)) {
    if (!component || typeof component !== "object" || (component as { type?: string }).type !== "VEVENT") {
      continue;
    }
    const event = component as VEvent;

    if (event.rrule) {
      try {
        const instances = ical.expandRecurringEvent(event, { from, to });
        for (const instance of instances) {
          items.push(
            toEventItem(
              `${event.uid}-${instance.start.toISOString()}`,
              textValue(instance.summary),
              instance.start,
              instance.end,
              instance.isFullDay,
              textValue(event.location),
              textValue(event.description),
            ),
          );
        }
      } catch (error) {
        warnInDev(`Skipped a recurring event (${event.uid}) that failed to expand: ${String(error)}`);
      }
      continue;
    }

    if (!event.start) continue;
    items.push(
      toEventItem(
        event.uid,
        textValue(event.summary),
        event.start,
        event.end ?? event.start,
        event.datetype === "date",
        textValue(event.location),
        textValue(event.description),
      ),
    );
  }
  return items;
}

function warnInDev(message: string): void {
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[events] ${message}`);
  }
}

export async function getEvents(): Promise<{ events: EventItem[]; usedFallback: boolean }> {
  const url = process.env.EVENTS_ICS_URL;
  if (!url) {
    warnInDev("EVENTS_ICS_URL is not set — showing sample events instead.");
    return { events: sampleEvents, usedFallback: true };
  }

  try {
    const res = await fetch(url, { next: { revalidate: 300 } });
    if (!res.ok) {
      warnInDev(`EVENTS_ICS_URL returned ${res.status} — showing sample events instead.`);
      return { events: sampleEvents, usedFallback: true };
    }
    const text = await res.text();
    const events = await parseIcsText(text);
    return { events, usedFallback: false };
  } catch (error) {
    warnInDev(`Could not read the events calendar — showing sample events instead. ${String(error)}`);
    return { events: sampleEvents, usedFallback: true };
  }
}
