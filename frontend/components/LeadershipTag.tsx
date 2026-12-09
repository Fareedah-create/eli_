import type { CSSProperties } from "react";

type LeadershipTagProps = {
  label: string;
  color: string;
  onColor?: string;
  people: { name: string; role?: string }[];
  size?: "md" | "lg";
};

// A conference-style name tag, reusing the home page's .tag styles.
// The coloured strip shows the team or role; below it, one or more names.
export default function LeadershipTag({
  label,
  color,
  onColor,
  people,
  size = "md",
}: LeadershipTagProps) {
  const style = { "--c": color, ...(onColor ? { "--on": onColor } : {}) } as CSSProperties;

  return (
    <li className={`tag leadership-tag leadership-tag--${size}`} style={style}>
      <span className="tag__hello">{label}</span>
      {people.map((person) => (
        <span key={person.name} className="leadership-tag__person">
          <span className="tag__name">{person.name}</span>
          {person.role && <span className="tag__job">{person.role}</span>}
        </span>
      ))}
    </li>
  );
}
