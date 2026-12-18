/** A speech bubble, used for messages sent to another chat. */
export function MessageIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <path d="M16 18h68v48H48L28 82V66h-12z" fill="none" stroke="currentColor" strokeWidth="8" />
      <path d="M30 36h40M30 50h28" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}
