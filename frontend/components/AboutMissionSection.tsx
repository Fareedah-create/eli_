import Section from "./Section";
import Pillar from "./Pillar";

// Reuses the home page's Pillar component (same blobs and icons) so the three
// pillars look identical across pages; only the official mission wording differs.
export default function AboutMissionSection() {
  return (
    <Section id="mission" ariaLabelledBy="mission-title" className="pillars">
      <div className="section__head">
        <p className="about-eyebrow">Our mission</p>
        <h2 className="display" id="mission-title">
          Built on three pillars
        </h2>
      </div>

      <ul className="pillars__list">
        <Pillar
          blob="peri"
          iconSrc="/assets/img/ruler.svg"
          iconWidth={392}
          iconHeight={391}
          title="Education"
          description="ELi provides workshops, seminars and skill-building sessions to foster personal and professional growth, equipping women in engineering with the tools to excel."
        />
        <Pillar
          blob="pink"
          iconSrc="/assets/img/fist.svg"
          iconWidth={333}
          iconHeight={442}
          title="Empowerment"
          description="ELi creates a supportive, diverse community through mentorship, networking and leadership opportunities, empowering women to achieve their full potential."
        />
        <Pillar
          blob="purple"
          iconSrc="/assets/img/wrench.svg"
          iconWidth={692}
          iconHeight={246}
          title="Skill building"
          description="ELi enhances technical and soft skills with hands-on projects, team collaborations and access to industry experts for practical growth."
        />
      </ul>
    </Section>
  );
}
