import Link from "next/link";
import Section from "./Section";

const DESTINATIONS = [
  {
    title: "Programmes",
    description: "Workshops, outreach and initiatives for women in engineering.",
    href: "/programs",
    linkLabel: "Explore programmes",
    color: "pink",
  },
  {
    title: "Events",
    description: "Find upcoming activities and look back at past gatherings.",
    href: "/events",
    linkLabel: "See events",
    color: "purple",
  },
  {
    title: "Opportunities",
    description: "Explore internships, scholarships, competitions and more.",
    href: "/opportunities",
    linkLabel: "Browse opportunities",
    color: "teal",
  },
];

export default function HomeHubSection() {
  return (
    <Section id="about" ariaLabelledBy="hub-title" className="hub">
      <div className="section__head">
        <h2 className="display" id="hub-title">
          Find your next step
        </h2>
        <p className="section__lede">
          Get to know ELi, take part in a programme, or find an opportunity made for your next
          move.
        </p>
      </div>

      <nav className="hub__destinations" aria-label="Explore ELi">
        {DESTINATIONS.map((destination) => (
          <Link
            className={`hub__destination hub__destination--${destination.color}`}
            href={destination.href}
            key={destination.title}
          >
            <span className="hub__destination-title">{destination.title}</span>
            <span className="hub__destination-description">{destination.description}</span>
            <span className="hub__destination-link">
              {destination.linkLabel} <span aria-hidden="true">↗</span>
            </span>
          </Link>
        ))}
      </nav>

      <nav className="hub__more" aria-label="More about ELi">
        <p className="hub__welcome" id="departments">
          Women from every engineering department are welcome in ELi.
        </p>
        <Link id="teams" href="/team">
          Meet the team <span aria-hidden="true">↗</span>
        </Link>
        <Link href="/about">
          About ELi <span aria-hidden="true">↗</span>
        </Link>
        <Link href="/resources">
          Browse resources <span aria-hidden="true">↗</span>
        </Link>
        <Link href="/updates">
          Latest updates <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </Section>
  );
}
