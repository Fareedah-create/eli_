"use client";

import { useMemo, useState, type ReactNode } from "react";
import EventsCalendarCard from "./EventsCalendarCard";
import EventsDayList from "./EventsDayList";
import EventsComingUpList from "./EventsComingUpList";
import type { EventItem } from "@/types/events";
import {
  buildMonthGrid,
  getEventsForDay,
  getLagosToday,
  getUpcomingEvents,
  keyParts,
  lagosDateKeyFromInstant,
  type DateKey,
} from "@/lib/events/calendar";
import { siteConfig } from "@/config/siteConfig";

type EventsCalendarSectionProps = {
  events: EventItem[];
  /** Rendered after "Coming up" in the right column — kept as a server-rendered
   * slot (not imported here) since it has no interactivity of its own. */
  gallerySlot: ReactNode;
};

export default function EventsCalendarSection({ events, gallerySlot }: EventsCalendarSectionProps) {
  const todayKey = useMemo(() => getLagosToday(), []);
  const todayParts = useMemo(() => keyParts(todayKey), [todayKey]);

  // The first selected day is the next upcoming event's day, or today if none.
  const initialSelectedKey = useMemo(() => {
    const soonest = getUpcomingEvents(events, todayKey, 1)[0];
    return soonest ? lagosDateKeyFromInstant(soonest.start) : todayKey;
  }, [events, todayKey]);
  const initialParts = useMemo(() => keyParts(initialSelectedKey), [initialSelectedKey]);

  const [viewedYear, setViewedYear] = useState(initialParts.y);
  const [viewedMonth, setViewedMonth] = useState(initialParts.m);
  const [selectedKey, setSelectedKey] = useState<DateKey>(initialSelectedKey);

  const cells = useMemo(
    () => buildMonthGrid(viewedYear, viewedMonth, events, todayKey),
    [viewedYear, viewedMonth, events, todayKey],
  );
  const dayEvents = useMemo(() => getEventsForDay(events, selectedKey), [events, selectedKey]);
  const upcoming = useMemo(() => getUpcomingEvents(events, todayKey, 3), [events, todayKey]);

  function selectDay(key: DateKey) {
    setSelectedKey(key);
    const parts = keyParts(key);
    setViewedYear(parts.y);
    setViewedMonth(parts.m);
  }

  function goToday() {
    setViewedYear(todayParts.y);
    setViewedMonth(todayParts.m);
    setSelectedKey(todayKey);
  }

  function prevMonth() {
    if (viewedMonth === 0) {
      setViewedYear((y) => y - 1);
      setViewedMonth(11);
    } else {
      setViewedMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (viewedMonth === 11) {
      setViewedYear((y) => y + 1);
      setViewedMonth(0);
    } else {
      setViewedMonth((m) => m + 1);
    }
  }

  return (
    <div className="ev-columns">
      <div className="ev-columns__calendar">
        <EventsCalendarCard
          year={viewedYear}
          month={viewedMonth}
          cells={cells}
          selectedKey={selectedKey}
          subscribeUrl={siteConfig.events.subscribeUrl}
          onSelectDay={selectDay}
          onPrevMonth={prevMonth}
          onNextMonth={nextMonth}
          onToday={goToday}
        />
      </div>
      <div className="ev-columns__side">
        <EventsDayList selectedKey={selectedKey} events={dayEvents} />
        <EventsComingUpList events={upcoming} onSelect={selectDay} />
        {gallerySlot}
      </div>
    </div>
  );
}
