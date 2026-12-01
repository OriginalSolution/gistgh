export function GhanaStar({ size = 42 }: { size?: number }) {
  return (
    <svg className="star-badge" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="21.3" fill="#CE1126" />
      <rect y="21.3" width="64" height="21.4" fill="#FCD116" />
      <rect y="42.7" width="64" height="21.3" fill="#006B3F" />
      <polygon
        fill="#000"
        points="32,16.2 35.8,27.2 47.4,27.4 38.1,34.2 41.6,45.2 32,38.7 22.4,45.2 25.9,34.2 16.6,27.4 28.2,27.2"
      />
    </svg>
  );
}
