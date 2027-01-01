import type { LogoAsset } from "@/config/site";

type BrandLogoProps = LogoAsset & {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  base,
  width,
  height,
  className,
  priority,
}: BrandLogoProps) {
  return (
    <picture>
      <source srcSet={`${base}.avif`} type="image/avif" />
      <source srcSet={`${base}.webp`} type="image/webp" />
      <img
        src={`${base}.jpg`}
        alt=""
        width={width}
        height={height}
        className={className}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
      />
    </picture>
  );
}