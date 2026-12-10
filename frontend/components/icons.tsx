export function WhatsAppIcon() {
  return (
    <svg className="btn__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.5 20.5l4.2-1.1A8.5 8.5 0 1 0 12 3.5Z" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

type HeartIconProps = {
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
};

export function HeartIcon({ fill = "currentColor", stroke, strokeWidth }: HeartIconProps = {}) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin={stroke ? "round" : undefined}
    >
      <path d="M24 40S6 29 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23z" />
    </svg>
  );
}

export function CogDotIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="7.5" strokeWidth={4} strokeDasharray="2.9 2.9" />
      <circle cx="12" cy="12" r="5" fill="var(--paper)" strokeWidth={2} />
    </svg>
  );
}
