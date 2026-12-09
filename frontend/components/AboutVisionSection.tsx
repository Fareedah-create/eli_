import Section from "./Section";

export default function AboutVisionSection() {
  return (
    <Section id="vision" ariaLabelledBy="vision-title" className="about-vision">
      <div className="about-vision__panel">
        <img className="about-vision__deco" src="/assets/img/sparkle-fat.svg" alt="" />
        <p className="about-vision__label" id="vision-title">
          Our vision
        </p>
        <p className="display about-vision__text">
          A world where women in engineering <span className="about-vision__highlight">thrive</span>
          , achieve equal opportunities, and are celebrated for their contributions.
        </p>
        <p className="about-vision__sub">
          ELi champions diversity, inclusion and leadership, inspiring passionate and innovative
          women to shape the future of engineering and positively impact society.
        </p>
      </div>
    </Section>
  );
}
