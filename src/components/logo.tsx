export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" className="fill-primary" />
      <path d="M32 11 14 18v13c0 11.500 7.600 19.600 18 23 10.400-3.400 18-11.500 18-23V18L32 11Z" className="fill-primary-foreground" />
      <path
        d="M24 25h16M24 31h16M27 25c7 0 9 2.500 9 6s-3 6-9 6l9 9"
        fill="none"
        className="stroke-primary"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
