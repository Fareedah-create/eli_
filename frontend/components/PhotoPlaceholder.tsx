import type { CSSProperties } from "react";

type PhotoPlaceholderProps = {
  label: string;
  color: string;
  onColor?: string;
  className?: string;
};

// A styled stand-in for a photo that hasn't been supplied yet. Swap it for an
// <img> once the team has sourced the real picture.
export default function PhotoPlaceholder({
  label,
  color,
  onColor,
  className = "",
}: PhotoPlaceholderProps) {
  const style = { "--c": color, ...(onColor ? { "--on": onColor } : {}) } as CSSProperties;

  return (
    <div
      className={`photo-placeholder ${className}`.trim()}
      style={style}
      role="img"
      aria-label={`Photo placeholder: ${label}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 3 7.2 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
      </svg>
      <span>Photo placeholder</span>
    </div>
  );
}
