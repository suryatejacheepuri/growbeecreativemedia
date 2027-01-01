import Link from "next/link";
import { InstagramGlyph } from "@/components/visual/InstagramGlyph";
import { instagramHandleFromUrl } from "@/lib/instagram";

type InstagramProfileLinkCardProps = {
  name: string;
  instagramUrl: string;
  handle?: string;
  accent: string;
};

export function InstagramProfileLinkCard({
  name,
  instagramUrl,
  handle,
  accent,
}: InstagramProfileLinkCardProps) {
  const handleLabel = handle
    ? handle.startsWith("@")
      ? handle
      : `@${handle}`
    : instagramHandleFromUrl(instagramUrl);

  return (
    <Link
      href={instagramUrl}
      className="instagram-profile-card group"
      rel="noopener noreferrer"
      target="_blank"
    >
      <span
        className="instagram-profile-card__icon"
        style={{ color: accent }}
        aria-hidden
      >
        <InstagramGlyph className="h-7 w-7" />
      </span>
      <span className="instagram-profile-card__body">
        <span className="instagram-profile-card__eyebrow">Instagram</span>
        <span className="instagram-profile-card__name">{name}</span>
        <span className="instagram-profile-card__handle">{handleLabel}</span>
      </span>
      <span className="instagram-profile-card__action">View on Instagram →</span>
    </Link>
  );
}