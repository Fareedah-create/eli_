import type { Metadata } from "next";
import Section from "@/components/Section";
import EventsHero from "@/components/EventsHero";
import EventsCalendarSection from "@/components/EventsCalendarSection";
import EventsGalleryTeaser from "@/components/EventsGalleryTeaser";
import { getEvents } from "@/lib/events/ical";
import {
  getLagosToday,
  getUpcomingEvents,
  daysBetweenKeys,
  lagosDateKeyFromInstant,
} from "@/lib/events/calendar";
import "@/styles/events.css";

// Re-reads the calendar feed at most every 5 minutes — see
// frontend/lib/events/ical.ts and frontend/docs/events-calendar.md.
export const revalidate = 300;

export const metadata: Metadata = { title: "Events — ELi" };

export default async function EventsPage() {
  const { events, usedFallback } = await getEvents();
  const todayKey = getLagosToday();
  const soonest = getUpcomingEvents(events, todayKey, 1)[0];
  const daysUntilNext = soonest
    ? daysBetweenKeys(todayKey, lagosDateKeyFromInstant(soonest.start))
    : undefined;

  return (
    <div className="events-page">
      {/* This page's own font pair (Bricolage Grotesque / DM Sans), distinct from
          the site's shared Nightly/Space Grotesk — loaded the same way the root
          layout loads its fonts (a plain <link>, not next/font). The root layout
          already preconnects to fonts.googleapis.com/fonts.gstatic.com. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font -- intentional:
          this font pair is scoped to this one page, not shared site-wide, so it
          belongs here rather than in a layout. */}
      <link
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <Section id="events-hero" ariaLabelledBy="events-hero-heading">
        {process.env.NODE_ENV !== "production" && usedFallback && (
          <p className="ev-dev-notice">
            Showing sample events — EVENTS_ICS_URL isn&apos;t set (or the feed
            couldn&apos;t be read). This notice only shows in development.
          </p>
        )}
        <EventsHero nextEvent={soonest} daysUntilNext={daysUntilNext} />
      </Section>
      <Section id="events-calendar">
        <EventsCalendarSection events={events} gallerySlot={<EventsGalleryTeaser />} />
      </Section>
    </div>
  );
}
