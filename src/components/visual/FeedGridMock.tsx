import Link from "next/link";

type FeedGridMockProps = {
  /** Nine cell fills (hex or css colors) */
  cells: string[];
  instagramUrl: string;
  label?: string;
  className?: string;
  /** Set false when the mock sits inside another link */
  showCta?: boolean;
};

export function FeedGridMock({
  cells,
  instagramUrl,
  label = "Live grid on Instagram",
  className = "",
  showCta = true,
}: FeedGridMockProps) {
  const palette = [...cells];
  while (palette.length < 9) {
    palette.push(cells[palette.length % cells.length] ?? "#1c1917");
  }

  return (
    <div className={`feed-mock ${className}`}>
      <div className="feed-mock__bezel" aria-hidden>
        <div className="feed-mock__screen">
          <div className="feed-mock__status">
            <span className="feed-mock__dot" />
            <span className="feed-mock__handle">feed preview</span>
          </div>
          <div className="feed-mock__grid">
            {palette.slice(0, 9).map((color, i) => (
              <div
                key={`${color}-${i}`}
                className="feed-mock__cell"
                style={{ background: color }}
              />
            ))}
          </div>
        </div>
      </div>
      {showCta ? (
        <Link
          href={instagramUrl}
          className="feed-mock__cta"
          rel="noopener noreferrer"
          target="_blank"
        >
          {label} →
        </Link>
      ) : null}
    </div>
  );
}