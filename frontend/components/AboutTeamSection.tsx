import Section from "./Section";
import LeadershipTag from "./LeadershipTag";

const EXECUTIVES = [
  { name: "Augusta Obi", role: "Chairperson", color: "var(--pink)", onColor: "var(--paper)" },
  {
    name: "Ramat Alabi",
    role: "Vice Chair, Engagement",
    color: "var(--purple)",
    onColor: "var(--paper)",
  },
  { name: "Tahir Sofiat", role: "Vice Chair, Communications", color: "var(--teal)" },
];

const TEAMS: { team: string; lead: string; deputy?: string; color: string; onColor?: string }[] = [
  {
    team: "Operations",
    lead: "Victory Abiodun-Omoniyi",
    deputy: "Testimony Adeniyi",
    color: "var(--peri)",
  },
  {
    team: "Quality Control",
    lead: "Munachi Ezeani",
    deputy: "Oloko Khadijat Busayo",
    color: "var(--purple)",
    onColor: "var(--paper)",
  },
  {
    team: "Training",
    lead: "Naomi Bright-Oridami",
    deputy: "Akpojotor Franca Oghenetejiri",
    color: "var(--orange)",
  },
  {
    team: "Sponsorship",
    lead: "Eboseremen Olivia",
    color: "var(--purple)",
    onColor: "var(--paper)",
  },
  {
    team: "External Relations",
    lead: "Moyofade Okeowo",
    deputy: "Zainab Adebayo",
    color: "var(--teal)",
  },
  {
    team: "Design",
    lead: "Ayo-Vaughan Omotola",
    deputy: "Ibukun Olayode",
    color: "var(--pink)",
    onColor: "var(--paper)",
  },
  {
    team: "Content",
    lead: "Obayemi Darasimi Jessie",
    deputy: "Mercy Emmanuel Ugheoke",
    color: "var(--pink)",
    onColor: "var(--paper)",
  },
  {
    team: "Marketing",
    lead: "Chisom Grace Nwosu",
    deputy: "Oluwaloseyi Farinde",
    color: "var(--teal)",
  },
  {
    team: "Logistics",
    lead: "Akintibu Bisola",
    deputy: "Oluwalola Esther",
    color: "var(--yellow)",
  },
  {
    team: "Web Development",
    lead: "Peace (Ella) Udotong",
    deputy: "Katrina Emegbagha",
    color: "var(--yellow)",
  },
];

export default function AboutTeamSection() {
  return (
    <Section id="team" ariaLabelledBy="team-title" className="about-team">
      <div className="section__head">
        <p className="about-eyebrow">Our team</p>
        <h2 className="display" id="team-title">
          Passionate, driven and committed
        </h2>
      </div>

      <ul className="about-team__execs">
        {EXECUTIVES.map((exec) => (
          <LeadershipTag
            key={exec.name}
            size="lg"
            label={exec.role}
            color={exec.color}
            onColor={exec.onColor}
            people={[{ name: exec.name }]}
          />
        ))}
      </ul>

      <h3 className="about-team__subtitle">Our teams</h3>
      <ul className="tags about-team__teams">
        {TEAMS.map((team) => (
          <LeadershipTag
            key={team.team}
            label={team.team}
            color={team.color}
            onColor={team.onColor}
            people={[
              { name: team.lead, role: "Lead" },
              ...(team.deputy ? [{ name: team.deputy, role: "Deputy" }] : []),
            ]}
          />
        ))}
      </ul>
    </Section>
  );
}
