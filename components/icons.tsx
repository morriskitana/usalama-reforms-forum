// Simple authored stroke icons for programme cards. No brand marks, no emoji.
type IconProps = { className?: string };

function Base({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </Base>
  );
}

export function ScaleIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M12 4v16" />
      <path d="M5 20h14" />
      <path d="M12 6L5 8m7-2l7 2" />
      <path d="M3 13l2-5 2 5a3.5 3.5 0 01-4 0z" />
      <path d="M17 13l2-5 2 5a3.5 3.5 0 01-4 0z" />
    </Base>
  );
}

export function PeopleIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S13.9 16 14.5 19" />
      <circle cx="17" cy="9" r="2.6" />
      <path d="M15.5 14.6c2.6.2 4.4 1.6 5 4.4" />
    </Base>
  );
}

export function EyeIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </Base>
  );
}

export function PickIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M14.5 4.5l5 5" />
      <path d="M13 3l7 7-2.5 1.5L11 5 13 3z" />
      <path d="M11 5L4 12l2 2 7-7" />
      <path d="M3 21l4-1 1-4" />
    </Base>
  );
}

export function ChartIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M4 4v16h16" />
      <path d="M8 16v-5" />
      <path d="M12 16V8" />
      <path d="M16 16v-3" />
      <path d="M20 16V6" />
    </Base>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M6 9l6 6 6-6" />
    </Base>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Base>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </Base>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M15 5l-7 7 7 7" />
    </Base>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M9 5l7 7-7 7" />
    </Base>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M9 5v14" />
      <path d="M15 5v14" />
    </Base>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M8 5l11 7-11 7V5z" />
    </Base>
  );
}

export function CompassIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
    </Base>
  );
}

export function TargetIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </Base>
  );
}

export function HeartIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z" />
    </Base>
  );
}

export function DocumentIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M7 3h7l4 4v14H7V3z" />
      <path d="M14 3v4h4" />
      <path d="M10 12h5" />
      <path d="M10 16h5" />
    </Base>
  );
}

export function NewsIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M4 5h13v14H6a2 2 0 01-2-2V5z" />
      <path d="M17 8h2a1 1 0 011 1v9a2 2 0 01-2 2" />
      <path d="M8 9h5" />
      <path d="M8 13h5" />
    </Base>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </Base>
  );
}

export function LayersIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
    </Base>
  );
}

export function MegaphoneIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M3 11v3l4 1 2 4h2l-1.5-4" />
      <path d="M7 11l10-6v12L7 14" />
      <path d="M20 9a4 4 0 010 6" />
    </Base>
  );
}

export function SlashIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M6 6l12 12" />
    </Base>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 9.5V21h5v-6h4v6h5V9.5" />
    </Base>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7.5l9 6 9-6" />
    </Base>
  );
}
