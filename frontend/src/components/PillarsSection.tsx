import Section from "./Section.tsx";
import Pillar from "./Pillar.tsx";

export default function PillarsSection() {
  return (
    <Section id="about" ariaLabelledBy="about-title" className="pillars">
      <div className="section__head">
        <h2 className="display" id="about-title">
          What ELi is about
        </h2>
        <p className="section__lede">
          Women in engineering don&rsquo;t always get the support they need to thrive. ELi is the
          community that gives it to them, and it stands on three things.
        </p>
      </div>

      <ul className="pillars__list">
        <Pillar
          blob="peri"
          iconSrc="/assets/img/ruler.svg"
          iconWidth={392}
          iconHeight={391}
          title="Education"
          description="Learning sessions and resources that explain hard things simply, the way a good friend would."
        />
        <Pillar
          blob="pink"
          iconSrc="/assets/img/fist.svg"
          iconWidth={333}
          iconHeight={442}
          title="Empowerment"
          description="Mentors and a network of women who have been where you are, and are cheering you on."
        />
        <Pillar
          blob="purple"
          iconSrc="/assets/img/wrench.svg"
          iconWidth={692}
          iconHeight={246}
          title="Skill building"
          description="Practical skills you can carry into your projects, internships and the career after."
        />
      </ul>
    </Section>
  );
}
