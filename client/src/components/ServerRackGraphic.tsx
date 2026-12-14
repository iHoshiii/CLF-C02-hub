interface ServerRackGraphicProps {
  accentColor: string;
  sizeClass: string;
}

// Crisp vector server rack icon representing an Amazon EC2 instance.
export function ServerRackGraphic({ accentColor, sizeClass }: ServerRackGraphicProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={`${sizeClass} shrink-0 transition-all duration-500`} aria-hidden="true">
      <rect x="6" y="7" width="36" height="10" rx="2.5" stroke={accentColor} strokeWidth="2.2" fill="#232f3e" />
      <circle cx="13" cy="12" r="1.6" fill={accentColor} />
      <line x1="20" y1="12" x2="35" y2="12" stroke="#d5dbdb" strokeWidth="2" strokeLinecap="round" />

      <rect x="6" y="19" width="36" height="10" rx="2.5" stroke={accentColor} strokeWidth="2.2" fill="#232f3e" />
      <circle cx="13" cy="24" r="1.6" fill={accentColor} />
      <line x1="20" y1="24" x2="35" y2="24" stroke="#d5dbdb" strokeWidth="2" strokeLinecap="round" />

      <rect x="6" y="31" width="36" height="10" rx="2.5" stroke={accentColor} strokeWidth="2.2" fill="#232f3e" />
      <circle cx="13" cy="36" r="1.6" fill="#1d8102" />
      <line x1="20" y1="36" x2="35" y2="36" stroke="#d5dbdb" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
