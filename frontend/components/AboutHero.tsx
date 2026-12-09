import type { CSSProperties } from "react";
import Section from "./Section";

// Decorative stickers on the graph-paper board. Purely visual (aria-hidden),
// so the words repeat ideas already in the page copy.
const STICKERS = [
  { src: "/assets/img/gear-pink.svg", className: "about-hero__sticker--gear" },
  { src: "/assets/img/sparkle-fat.svg", className: "about-hero__sticker--sparkle" },
  { src: "/assets/img/hardhat.svg", className: "about-hero__sticker--hardhat" },
  { src: "/assets/img/goggles.svg", className: "about-hero__sticker--goggles" },
];

const WORDS: { text: string; color: string }[] = [
  { text: "Educate", color: "var(--yellow)" },
  { text: "Empower", color: "var(--pink)" },
  { text: "Build", color: "var(--teal)" },
  { text: "Lead", color: "var(--purple)" },
];

export default function AboutHero() {
  return (
    <Section id="about-hero" ariaLabelledBy="about-hero-title" className="about-hero">
      <div className="about-hero__copy">
        <p className="about-eyebrow">About us</p>
        <h1 className="display about-hero__title" id="about-hero-title">
          Where women in <span className="about-hero__highlight">engineering</span> thrive
        </h1>
        <p className="section__lede">
          ELi empowers women in engineering and STEM at the University of Lagos through education,
          mentorship and skill-building.
        </p>
      </div>

      <div className="about-hero__board" aria-hidden="true">
        {STICKERS.map((sticker) => (
          <img
            key={sticker.src}
            className={`about-hero__sticker ${sticker.className}`}
            src={sticker.src}
            alt=""
          />
        ))}
        <ul className="about-hero__words">
          {WORDS.map((word) => (
            <li key={word.text} className="chip" style={{ "--c": word.color } as CSSProperties}>
              {word.text}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
