type KeelMarkProps = {
  size?: number;
  title?: string;
  className?: string;
};

/**
 * KEEL v3 mark in Calm colors (ink tile, white strokes, accent dot; light tile in dark mode).
 * Geometry from brand/logo/keel-v3-mark.svg. Colors come from the --mark-* tokens.
 */
export function KeelMark({ size = 32, title, className }: KeelMarkProps) {
  // Thicker strokes at small sizes so the mark stays legible (matches the design canvas).
  const strokeWidth = size <= 64 ? 40 : 17;
  const dotRadius = size <= 64 ? 60 : 55;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect width="1024" height="1024" rx="224" fill="var(--mark-tile)" />
      <g
        fill="none"
        stroke="var(--mark-stroke)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M232 267 L515 748 L796 267" />
        <path d="M232 267 L515 527 L796 267" />
        <path d="M515 527 L515 748" />
      </g>
      <circle cx="512" cy="372" r={dotRadius} fill="var(--mark-dot)" />
    </svg>
  );
}
