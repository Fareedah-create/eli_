import type { CSSProperties } from "react";
import Section from "./Section.tsx";

const DEPARTMENTS: { name: string; color: string }[] = [
  { name: "Biomedical", color: "var(--pink)" },
  { name: "Chemical", color: "var(--purple)" },
  { name: "Civil and Environmental", color: "var(--teal)" },
  { name: "Computer", color: "var(--orange)" },
  { name: "Electrical and Electronics", color: "var(--peri)" },
  { name: "Mechanical", color: "var(--yellow)" },
  { name: "Metallurgical and Materials", color: "var(--pink)" },
  { name: "Petroleum and Gas", color: "var(--teal)" },
  { name: "Surveying and Geoinformatics", color: "var(--purple)" },
  { name: "Systems", color: "var(--orange)" },
];

export default function DepartmentsSection() {
  return (
    <Section id="departments" ariaLabelledBy="dept-title" className="depts">
      <div className="depts__copy">
        <h2 className="display" id="dept-title">
          Every engineering department is welcome
        </h2>
        <p>
          Whichever corner of the faculty you&rsquo;re in, there are girls in ELi who get it. Not
          in engineering but curious? You&rsquo;re welcome too.
        </p>
      </div>
      <ul className="chips">
        {DEPARTMENTS.map((dept) => (
          <li key={dept.name} className="chip" style={{ "--c": dept.color } as CSSProperties}>
            {dept.name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
