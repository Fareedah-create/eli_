import Section from "./Section";

export default function AboutWhoSection() {
  return (
    <Section id="who-we-are" ariaLabelledBy="who-title" className="about-who">
      <div className="about-who__head">
        <p className="about-eyebrow">Who we are</p>
        <h2 className="display" id="who-title">
          The Engineering Ladies Initiative
        </h2>
      </div>
      <div className="about-who__card">
        <p>
          ELi empowers women in engineering and STEM at the University of Lagos through education,
          mentorship and skill-building. By promoting gender equality and offering networking
          opportunities, ELi supports the next generation of female engineers to thrive and lead in
          the field.
        </p>
        <p>Our community also welcomes people who are curious about engineering.</p>
      </div>
    </Section>
  );
}
