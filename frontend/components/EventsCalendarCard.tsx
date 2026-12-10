import Button from "./Button";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "./icons";
import type { DayCell, DateKey } from "@/lib/events/calendar";
import { formatMonthLabel } from "@/lib/events/format";

const WEEKDAY_LABELS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const CATEGORY_DOT: Record<string, string> = {
  workshop: "var(--pink)",
  talk: "var(--ev-butter)",
  hangout: "var(--ev-lilac)",
};

type EventsCalendarCardProps = {
  year: number;
  month: number;
  cells: (DayCell | null)[];
  selectedKey: DateKey;
  subscribeUrl: string;
  onSelectDay: (key: DateKey) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
};

export default function EventsCalendarCard({
  year,
  month,
  cells,
  selectedKey,
  subscribeUrl,
  onSelectDay,
  onPrevMonth,
  onNextMonth,
  onToday,
}: EventsCalendarCardProps) {
  return (
    <div className="ev-calendar">
      <svg aria-hidden="true" className="ev-calendar__rings">
        <defs>
          <pattern id="ev-rings" width={28} height={34} patternUnits="userSpaceOnUse">
            <rect x={9} y={2} width={10} height={30} rx={5} fill="var(--ev-plum)" />
            <rect x={12} y={7} width={4} height={9} rx={2} fill="var(--ev-blush-dark)" />
          </pattern>
        </defs>
        <rect width="100%" height={34} fill="url(#ev-rings)" />
      </svg>

      <div className="ev-calendar__head">
        <h2>{formatMonthLabel(year, month)}</h2>
        <div className="ev-calendar__nav">
          <Button variant="paper" onClick={onToday}>
            Today
          </Button>
          <Button variant="paper" className="btn--round" aria-label="Previous month" onClick={onPrevMonth}>
            <ChevronLeftIcon />
          </Button>
          <Button variant="paper" className="btn--round" aria-label="Next month" onClick={onNextMonth}>
            <ChevronRightIcon />
          </Button>
        </div>
      </div>

      <div className="ev-weekdays" aria-hidden="true">
        {WEEKDAY_LABELS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>

      <div className="ev-grid">
        {cells.map((cell, i) => {
          if (!cell) return <span key={i} aria-hidden="true" />;
          const col = i % 7;
          const isSelected = cell.key === selectedKey;
          const edgeClass = col < 2 ? " ev-day--left" : col > 4 ? " ev-day--right" : "";
          const classes = [
            "ev-day",
            cell.events.length ? "is-event" : "",
            isSelected ? "is-selected" : "",
            cell.isToday ? "is-today" : "",
          ]
            .filter(Boolean)
            .join(" ") + edgeClass;

          const dateLabel = `${cell.day} ${formatMonthLabel(year, month)}`;
          const ariaLabel = cell.events.length
            ? `${dateLabel}, ${cell.events.map((e) => e.title).join(", ")}`
            : `${dateLabel}, nothing planned`;

          return (
            <button
              key={cell.key}
              type="button"
              className={classes}
              aria-pressed={isSelected}
              aria-label={ariaLabel}
              onClick={() => onSelectDay(cell.key)}
            >
              <span>{cell.day}</span>
              {cell.events.length > 0 && (
                <span className="ev-day__dots" aria-hidden="true">
                  {cell.events.slice(0, 4).map((ev, idx) => (
                    <i
                      key={idx}
                      className="ev-day__dot"
                      style={{ background: CATEGORY_DOT[ev.category] }}
                    />
                  ))}
                </span>
              )}
              {cell.events.length > 0 && (
                <span className="ev-peek" role="tooltip" aria-hidden="true">
                  <strong style={{ display: "block" }}>
                    {cell.events[0].title}
                    {cell.events.length > 1 ? ` and ${cell.events.length - 1} more` : ""}
                  </strong>
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="ev-calendar__foot">
        <div className="ev-legend">
          <span className="ev-legend__item">
            <i className="ev-legend__dot" style={{ background: "var(--pink)" }} />
            Workshop
          </span>
          <span className="ev-legend__item">
            <i className="ev-legend__dot" style={{ background: "var(--ev-butter)" }} />
            Talk
          </span>
          <span className="ev-legend__item">
            <i className="ev-legend__dot" style={{ background: "var(--ev-lilac)" }} />
            Hangout
          </span>
        </div>
        <Button variant="paper" href={subscribeUrl} target="_blank" rel="noreferrer" icon={<CalendarIcon />}>
          Add the ELi calendar to your phone
        </Button>
      </div>
    </div>
  );
}
