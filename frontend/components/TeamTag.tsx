import type { CSSProperties } from "react";

type TeamTagProps = {
  color: string;
  onColor?: string;
  name: string;
  job: string;
};

export default function TeamTag({ color, onColor, name, job }: TeamTagProps) {
  const style = {
    "--c": color,
    ...(onColor ? { "--on": onColor } : {}),
  } as CSSProperties;

  return (
    <li className="tag" style={style}>
      <span className="tag__hello">Hello, we&rsquo;re</span>
      <span className="tag__name">{name}</span>
      <span className="tag__job">{job}</span>
    </li>
  );
}
