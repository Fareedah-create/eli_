import Section from "./Section.tsx";
import TeamTag from "./TeamTag.tsx";

const TEAMS: { name: string; job: string; color: string; onColor?: string }[] = [
  {
    name: "Content",
    job: "We write the posts, threads and captions you see.",
    color: "var(--pink)",
    onColor: "#fff",
  },
  {
    name: "Sponsorship",
    job: "We find the partners who back ELi's programs.",
    color: "var(--purple)",
    onColor: "#fff",
  },
  { name: "Marketing", job: "We get the word out on campus and online.", color: "var(--teal)" },
  {
    name: "Logistics",
    job: "Venues, materials, and events that start on time.",
    color: "var(--yellow)",
  },
  {
    name: "Training",
    job: "We plan the learning sessions and workshops.",
    color: "var(--orange)",
  },
  { name: "Operations", job: "We keep the whole initiative organized.", color: "var(--peri)" },
  {
    name: "Design",
    job: "Graphics, stickers, and everything pretty.",
    color: "var(--pink)",
    onColor: "#fff",
  },
  {
    name: "Quality Control",
    job: "We check the details before anything goes out.",
    color: "var(--purple)",
    onColor: "#fff",
  },
  {
    name: "External Relations",
    job: "We build bridges with other communities.",
    color: "var(--teal)",
  },
  {
    name: "Web Development",
    job: "We build ELi's websites, this one included.",
    color: "var(--yellow)",
  },
];

export default function TeamsSection() {
  return (
    <Section id="teams" ariaLabelledBy="teams-title" className="teams">
      <div className="section__head">
        <h2 className="display" id="teams-title">
          The teams who make ELi happen
        </h2>
        <p className="section__lede">ELi 4.0 is run by student volunteers across ten teams.</p>
      </div>

      <ul className="tags">
        {TEAMS.map((team) => (
          <TeamTag key={team.name} color={team.color} onColor={team.onColor} name={team.name} job={team.job} />
        ))}
      </ul>

      <p className="teams__note">
        <img src="/assets/img/hardhat.svg" alt="" width={861} height={557} />
        <span>
          Volunteer applications for ELi 4.0 have closed. Join the community to hear first when
          the next cohort opens.
        </span>
      </p>
    </Section>
  );
}
