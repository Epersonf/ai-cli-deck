interface Props {
  size?: number;
}

/** A chevron pointing down; rotate it with CSS for other directions. */
export function ChevronIcon({ size = 16 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={12}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 38l28 28 28-28" />
    </svg>
  );
}
