import type { EventItem } from "@/types/events";

// Fallback sample events, used when EVENTS_ICS_URL is missing/empty or the feed
// fetch fails (see frontend/lib/events/ical.ts). Dates are relative to "now" so
// this data stays meaningfully "upcoming" no matter when it's viewed, rather
// than going stale like fixed hardcoded dates would.

// Africa/Lagos has no daylight saving time (fixed UTC+1 year-round), so a
// Lagos-local hour is always just UTC hour - 1.
function isoAtLagos(daysFromNow: number, lagosHour: number, lagosMinute = 0): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + daysFromNow);
  d.setUTCHours(lagosHour - 1, lagosMinute, 0, 0);
  return d.toISOString();
}

function isoDateOnly(daysFromNow: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + daysFromNow);
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString();
}

// TODO(team): replace with each event's real registration link. Clearly a
// placeholder (the .example TLD is reserved by RFC 2606 and can never
// resolve to a real site) so the Register button shows without pointing
// anywhere real until the team provides actual links.
function registerPlaceholder(slug: string): string {
  return `https://example.com/register/${slug}`;
}

export const sampleEvents: EventItem[] = [
  {
    id: "sample-workshop-night",
    title: "Workshop night",
    category: "workshop",
    start: isoAtLagos(4, 10, 0),
    end: isoAtLagos(4, 13, 0),
    allDay: false,
    location: "[venue]",
    description: "A hands-on session. Bring a laptop and a friend.",
    rsvpUrl: registerPlaceholder("workshop-night"),
  },
  {
    id: "sample-career-talk",
    title: "Career talk",
    category: "talk",
    start: isoAtLagos(9, 17, 0),
    end: isoAtLagos(9, 18, 30),
    allDay: false,
    location: "Online",
    description: "A guest speaker shares how they started out in engineering.",
    rsvpUrl: registerPlaceholder("career-talk"),
  },
  {
    id: "sample-ama-hour",
    title: "Ask me anything hour",
    category: "talk",
    start: isoAtLagos(9, 19, 0),
    end: isoAtLagos(9, 20, 0),
    allDay: false,
    location: "Online",
    description: "Bring your questions for the speaker and the ELi teams.",
    rsvpUrl: registerPlaceholder("ama-hour"),
  },
  {
    id: "sample-study-jam",
    title: "Study jam",
    category: "hangout",
    start: isoAtLagos(11, 14, 0),
    end: isoAtLagos(11, 16, 0),
    allDay: false,
    location: "[venue]",
    description: "Snacks, past questions and good company.",
    rsvpUrl: registerPlaceholder("study-jam"),
  },
  {
    id: "sample-design-sprint",
    title: "Design sprint",
    category: "workshop",
    start: isoAtLagos(14, 11, 0),
    end: isoAtLagos(14, 15, 0),
    allDay: false,
    location: "[venue]",
    description: "Build a small project in teams over one afternoon.",
    rsvpUrl: registerPlaceholder("design-sprint"),
  },
  {
    id: "sample-orientation-day",
    title: "Orientation day",
    category: "hangout",
    start: isoDateOnly(20),
    end: isoDateOnly(21), // exclusive end, per iCal all-day convention
    allDay: true,
    location: "[venue]",
    description: "Meet the new teams and the people behind ELi.",
    rsvpUrl: registerPlaceholder("orientation-day"),
  },
  {
    id: "sample-hackathon-weekend",
    title: "Hackathon weekend",
    category: "workshop",
    start: isoAtLagos(25, 10, 0),
    end: isoAtLagos(26, 17, 0),
    allDay: false,
    location: "[venue]",
    description: "A two-day build event. Teams form on the first morning.",
    rsvpUrl: registerPlaceholder("hackathon-weekend"),
  },
];
