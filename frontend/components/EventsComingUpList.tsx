import { ChevronRightIcon } from "./icons";
import type { EventItem } from "@/types/events";
import type { DateKey } from "@/lib/events/calendar";
import { lagosDateKeyFromInstant } from "@/lib/events/calendar";
import { formatEventTimeRange, formatShortDateParts } from "@/lib/events/format";

type EventsComingUpListProps = {
  events: EventItem[];
  onSelect: (key: DateKey) => void;
};

export default function EventsComingUpList({ events, onSelect }: EventsComingUpListProps) {
  if (events.length === 0) return null;

  return (
    <section className="ev-upcoming">
      <h2>Coming up</h2>
      {events.map((ev) => {
        const key = lagosDateKeyFromInstant(ev.start);
        const { day, month } = formatShortDateParts(key);
        return (
          <button
            key={ev.id}
            type="button"
            className="ev-upcoming__row"
            onClick={() => onSelect(key)}
          >
            <span className="ev-upcoming__date">
              <span className="ev-upcoming__date-month">{month}</span>
              <span className="ev-upcoming__date-day">{day}</span>
            </span>
            <span className="ev-upcoming__text">
              <strong>{ev.title}</strong>
              <span>{formatEventTimeRange(ev)}</span>
            </span>
            <ChevronRightIcon />
          </button>
        );
      })}
    </section>
  );
}
