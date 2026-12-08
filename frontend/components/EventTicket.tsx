import Button from "./Button";
import { ClockIcon, LocationIcon } from "./icons";
import type { EventItem } from "@/types/events";
import { formatEventTimeRange, formatShortDateParts, buildGoogleCalendarLink } from "@/lib/events/format";
import { lagosDateKeyFromInstant } from "@/lib/events/calendar";

const CATEGORY_LABEL: Record<EventItem["category"], string> = {
  workshop: "Workshop",
  talk: "Talk",
  hangout: "Hangout",
};
const CATEGORY_DOT: Record<EventItem["category"], string> = {
  workshop: "var(--pink)",
  talk: "var(--ev-butter)",
  hangout: "var(--ev-lilac)",
};

export default function EventTicket({ event }: { event: EventItem }) {
  const { weekday, day, month } = formatShortDateParts(lagosDateKeyFromInstant(event.start));

  return (
    <article className="ev-ticket">
      <div className="ev-ticket__stub">
        <span className="ev-ticket__stub-weekday">{weekday}</span>
        <span className="ev-ticket__stub-day">{day}</span>
        <span className="ev-ticket__stub-month">{month}</span>
      </div>
      <div className="ev-ticket__tear" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="ev-ticket__body">
        <span className="ev-ticket__cat">
          <i
            aria-hidden="true"
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: CATEGORY_DOT[event.category],
              border: "1.5px solid var(--ev-plum)",
              display: "block",
            }}
          />
          {CATEGORY_LABEL[event.category]}
        </span>
        <h3>{event.title}</h3>
        <span className="ev-ticket__meta">
          <ClockIcon />
          {formatEventTimeRange(event)}
        </span>
        {event.location && (
          <span className="ev-ticket__meta">
            <LocationIcon />
            {event.location}
          </span>
        )}
        <p className="ev-ticket__desc">{event.description}</p>
        <div className="ev-ticket__actions">
          {event.rsvpUrl && (
            <Button variant="pink" href={event.rsvpUrl} target="_blank" rel="noreferrer">
              Register
            </Button>
          )}
          <Button variant="paper" href={buildGoogleCalendarLink(event)} target="_blank" rel="noreferrer">
            Save the date
          </Button>
        </div>
      </div>
    </article>
  );
}
