type PillarProps = {
  blob: "peri" | "pink" | "purple";
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
  title: string;
  description: string;
};

export default function Pillar({ blob, iconSrc, iconWidth, iconHeight, title, description }: PillarProps) {
  return (
    <li className="pillar">
      <div className={`pillar__art blob blob--${blob}`}>
        <img src={iconSrc} alt="" width={iconWidth} height={iconHeight} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  );
}
