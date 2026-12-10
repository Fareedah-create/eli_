import type { CSSProperties } from "react";
import Section from "./Section";

const ACTIVITIES: { title: string; description: string; icon: string; color: string }[] = [
  {
    title: "Mentorship sessions",
    description: "Providing guidance and support for women in engineering.",
    icon: "/assets/img/fist.svg",
    color: "var(--pink)",
  },
  {
    title: "Training workshops",
    description: "Equipping members with essential skills and knowledge.",
    icon: "/assets/img/wrench.svg",
    color: "var(--peri)",
  },
  {
    title: "Community-building events",
    description: "Hosting engaging activities like movie nights.",
    icon: "/assets/img/sparkle-fat.svg",
    color: "var(--teal)",
  },
  {
    title: "Networking opportunities",
    description: "Organising dinners to foster connections and collaboration.",
    icon: "/assets/img/gear-yellow.svg",
    color: "var(--orange)",
  },
];

export default function AboutWhatWeDoSection() {
  return (
    <Section id="what-we-do" ariaLabelledBy="what-title" className="about-what">
      <div className="section__head">
        <p className="about-eyebrow">What we do</p>
        <h2 className="display" id="what-title">
          How we show up for our community
        </h2>
      </div>

      <ul className="about-what__grid">
        {ACTIVITIES.map((activity) => (
          <li
            key={activity.title}
            className="about-what__card"
            style={{ "--c": activity.color } as CSSProperties}
          >
            <span className="about-what__icon">
              <img src={activity.icon} alt="" />
            </span>
            <h3>{activity.title}</h3>
            <p>{activity.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
