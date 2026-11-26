type Props = { className?: string; withWordmark?: boolean; inverted?: boolean };

/** Architectural pillar mark: pediment, three fluted columns, stylobate. */
export function PillarMark({ className = "h-9 w-9", inverted = false }: { className?: string; inverted?: boolean }) {
  const bg = inverted ? "#FAF9F6" : "#14362B";
  const fg = inverted ? "#14362B" : "#FAF9F6";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill={bg} />
      <path d="M8 14 20 7l12 7H8Z" fill={fg} />
      <rect x="10.5" y="16" width="3.5" height="13" rx="0.6" fill={fg} />
      <rect x="18.25" y="16" width="3.5" height="13" rx="0.6" fill="#D97706" />
      <rect x="26" y="16" width="3.5" height="13" rx="0.6" fill={fg} />
      <rect x="8" y="30.5" width="24" height="2.5" rx="0.6" fill={fg} />
    </svg>
  );
}

export function PillarLogo({ className = "", withWordmark = true, inverted = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <PillarMark inverted={inverted} />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`font-serif text-[1.05rem] font-semibold tracking-tight ${inverted ? "text-cream" : "text-forest-900"}`}>
            Pillar Academy
          </span>
          <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] ${inverted ? "text-sage-300" : "text-forest-600"}`}>
            &amp; Entrepreneurial Venture
          </span>
        </span>
      )}
    </span>
  );
}
