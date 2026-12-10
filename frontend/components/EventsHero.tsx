import type { EventItem } from "@/types/events";
import { formatCountdown } from "@/lib/events/format";

type EventsHeroProps = {
  nextEvent?: EventItem;
  daysUntilNext?: number;
};

export default function EventsHero({ nextEvent, daysUntilNext }: EventsHeroProps) {
  return (
    <div className="ev-hero">
      <div className="ev-hero__intro">
        <h1 id="events-hero-heading">
          What&apos;s coming <span className="ev-highlight">up.</span>
        </h1>
        <p>
          Workshops, talks and hangouts. Pick a day with a pink background to
          see what is on.
        </p>
      </div>
      {nextEvent && daysUntilNext !== undefined && (
        <div className="ev-next">
          <span className="ev-next__label">
            <NextUpIcon />
            NEXT UP
          </span>
          <span className="ev-next__title">{nextEvent.title}</span>
          <span className="ev-next__when">{formatCountdown(daysUntilNext)}</span>
        </div>
      )}
    </div>
  );
}

function NextUpIcon() {
  return (
    <svg className="ev-next__spin" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="14" stroke="var(--pink)" strokeWidth={8} strokeDasharray="5.5 5.5" />
      <circle cx="24" cy="24" r="11" fill="var(--pink)" stroke="var(--ev-plum)" strokeWidth={2.5} />
      <circle cx="24" cy="24" r="4.5" fill="var(--ev-butter-light)" stroke="var(--ev-plum)" strokeWidth={2.5} />
    </svg>
  );
}
