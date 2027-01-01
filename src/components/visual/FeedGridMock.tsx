import Link from "next/link";
import { InstagramGlyph } from "@/components/visual/InstagramGlyph";
import { instagramHandleFromUrl } from "@/lib/instagram";

export type FeedPreviewTheme = {
  background: string;
  foreground: string;
  accent: string;
};

type FeedGridMockProps = {
  instagramUrl: string;
  /** Public Instagram handle without @; falls back to parsing instagramUrl */
  handle?: string;
  theme: FeedPreviewTheme;
  label?: string;
  className?: string;
  /** Set false when the mock sits inside another link */
  showCta?: boolean;
  /** Set false when a parent element is already a link (avoids nested anchors) */
  linkCells?: boolean;
};

function displayHandle(handle: string | undefined, instagramUrl: string): string {
  if (handle) {
    return handle.startsWith("@") ? handle : `@${handle}`;
  }
  return instagramHandleFromUrl(instagramUrl);
}

function cellBackground(theme: FeedPreviewTheme, index: number): string {
  const { accent, background, foreground } = theme;
  const mixes = [
    `linear-gradient(145deg, ${accent}55, ${background})`,
    `linear-gradient(160deg, ${background}, ${accent}33)`,
    `linear-gradient(135deg, ${foreground}18, ${background})`,
    `linear-gradient(145deg, ${accent}40, ${background})`,
    `linear-gradient(165deg, ${background}, ${accent}44)`,
    `linear-gradient(135deg, ${accent}28, ${foreground}12)`,
    `linear-gradient(145deg, ${background}, ${accent}38)`,
    `linear-gradient(160deg, ${foreground}14, ${background})`,
    `linear-gradient(135deg, ${accent}50, ${background})`,
  ];
  return mixes[index % mixes.length];
}

export function FeedGridMock({
  instagramUrl,
  handle,
  theme,
  label = "View on Instagram",
  className = "",
  showCta = true,
  linkCells = showCta,
}: FeedGridMockProps) {
  const handleLabel = displayHandle(handle, instagramUrl);

  return (
    <div className={`feed-mock ${className}`}>
      <div className="feed-mock__bezel">
        <FeedMockScreen
          handleLabel={handleLabel}
          instagramUrl={instagramUrl}
          theme={theme}
          linkCells={linkCells}
        />
      </div>
      {showCta ? (
        <Link
          href={instagramUrl}
          className="feed-mock__cta"
          rel="noopener noreferrer"
          target="_blank"
          aria-label={`${label} (${handleLabel})`}
        >
          {label} →
        </Link>
      ) : null}
    </div>
  );
}

function FeedMockScreen({
  handleLabel,
  instagramUrl,
  theme,
  linkCells,
}: {
  handleLabel: string;
  instagramUrl: string;
  theme: FeedPreviewTheme;
  linkCells: boolean;
}) {
  return (
    <div className="feed-mock__screen">
      <p className="feed-mock__status">
        <span className="feed-mock__dot" aria-hidden />
        <span className="feed-mock__handle">{handleLabel}</span>
      </p>
      <FeedMockGrid
        handleLabel={handleLabel}
        instagramUrl={instagramUrl}
        theme={theme}
        linkCells={linkCells}
      />
    </div>
  );
}

function FeedMockGrid({
  handleLabel,
  instagramUrl,
  theme,
  linkCells,
}: {
  handleLabel: string;
  instagramUrl: string;
  theme: FeedPreviewTheme;
  linkCells: boolean;
}) {
  return (
    <div className="feed-mock__grid" role="group" aria-label={`Instagram preview for ${handleLabel}`}>
      {Array.from({ length: 9 }, (_, i) => {
        const isCenter = i === 4;
        const cell = (
          <div
            className={`feed-mock__cell${isCenter ? " feed-mock__cell--hub" : ""}`}
            style={{ background: cellBackground(theme, i) }}
          >
            {isCenter ? (
              <>
                <InstagramGlyph className="feed-mock__cell-icon" />
                <span className="feed-mock__cell-label">Posts on Instagram</span>
              </>
            ) : (
              <span className="feed-mock__cell-shimmer" aria-hidden />
            )}
          </div>
        );

        if (isCenter && linkCells) {
          return (
            <Link
              key={i}
              href={instagramUrl}
              className="feed-mock__cell-link"
              rel="noopener noreferrer"
              target="_blank"
              aria-label={`Open ${handleLabel} on Instagram`}
            >
              {cell}
            </Link>
          );
        }

        return <div key={i}>{cell}</div>;
      })}
    </div>
  );
}