import type { CSSProperties } from "react";
import Section from "./Section";

// Core values from the official ELi brand guidelines.
const VALUES: { name: string; color: string }[] = [
  { name: "Empowerment", color: "var(--pink)" },
  { name: "Diversity", color: "var(--yellow)" },
  { name: "Innovation", color: "var(--purple)" },
  { name: "Collaboration", color: "var(--teal)" },
  { name: "Excellence", color: "var(--orange)" },
  { name: "Honesty", color: "var(--peri)" },
  { name: "Respect", color: "var(--pink)" },
];

export default function AboutValuesSection() {
  return (
    <Section id="values" ariaLabelledBy="values-title" className="about-values">
      <div className="section__head about-values__head">
        <p className="about-eyebrow">What guides us</p>
        <h2 className="display" id="values-title">
          Our core values
        </h2>
      </div>

      <ul className="chips about-values__list">
        {VALUES.map((value) => (
          <li key={value.name} className="chip" style={{ "--c": value.color } as CSSProperties}>
            {value.name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
