import { Badge } from './ui/Badge';

export function WorldIDVerifiedBadge() {
  return (
    <Badge variant="verified">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <circle cx="6" cy="6" r="5.5" stroke="currentColor" strokeWidth="1" />
        <path
          d="M3.5 6L5.5 8L8.5 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      World ID Verified
    </Badge>
  );
}
