export function Mark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect
        x="1.6"
        y="6.4"
        width="16.6"
        height="19.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <line x1="18.2" y1="16" x2="21" y2="16" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="23.2" cy="16" r="2.15" fill="var(--reference)" />
      <line x1="25.35" y1="16" x2="27.15" y2="16" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="29.35" cy="16" r="2.15" fill="currentColor" />
    </svg>
  );
}
