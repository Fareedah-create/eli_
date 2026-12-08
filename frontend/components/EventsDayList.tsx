import EventTicket from "./EventTicket";
import Button from "./Button";
import { SparkleIcon } from "./icons";
import type { EventItem } from "@/types/events";
import type { DateKey } from "@/lib/events/calendar";
import { formatDayHeading } from "@/lib/events/format";
import { siteConfig } from "@/config/siteConfig";

type EventsDayListProps = {
  selectedKey: DateKey;
  events: EventItem[];
};

export default function EventsDayList({ selectedKey, events }: EventsDayListProps) {
  return (
    <section aria-live="polite" className="ev-day-section">
      <h2>{formatDayHeading(selectedKey)}</h2>
      {events.length > 0 ? (
        events.map((ev) => <EventTicket key={ev.id} event={ev} />)
      ) : (
        <div className="ev-empty-day">
          <span className="ev-empty-day__icon" aria-hidden="true">
            <SparkleIcon fill="var(--ev-butter)" stroke="var(--ev-plum)" strokeWidth={3} />
          </span>
          <h3>Nothing planned for this day</h3>
          <p>
            Try a day with a pink background, or hear about new events first
            in the WhatsApp community.
          </p>
          <Button variant="paper" href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer">
            Join the WhatsApp community
          </Button>
        </div>
      )}
    </section>
  );
}
