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
