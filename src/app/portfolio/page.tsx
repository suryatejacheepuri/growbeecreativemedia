import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { PageHero } from "@/components/PageHero";
import { FeedGridMock } from "@/components/visual/FeedGridMock";
import { clients } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Growbee Creative Media portfolio—case studies across dining, lifestyle, and more on Instagram.",
  path: "/portfolio",
});

function gridCells(client: (typeof clients)[number]) {
  const { theme } = client;
  return [
    theme.accent,
    theme.background,
    theme.foreground,
    theme.accent,
    theme.background,
    theme.foreground,
    theme.accent,
    theme.background,
    theme.foreground,
  ];
}

export default function PortfolioIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Case studies with their own visual world."
        description="Each collaboration gets art direction that matches the brand—not a one-size template. Dining and hospitality are part of our work, alongside other segments; tap through to Instagram for live posts."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <ul className="grid gap-10 sm:grid-cols-2">
        {clients.map((client) => (
          <li key={client.slug}>
            <Link
              href={`/portfolio/${client.slug}`}
              className="portfolio-card group block h-full bg-white"
            >
              <div
                className="relative p-6 pb-8"
                style={{
                  background: `linear-gradient(165deg, ${client.theme.background}, #0c0a09)`,
                  color: client.theme.foreground,
                }}
              >
                <CardGlow color={client.theme.accent} />
                <FeedGridMock
                  cells={gridCells(client)}
                  instagramUrl={client.instagram}
                  showCta={false}
                  className="mb-6"
                />
                <BrandLogo
                  {...client.logo}
                  className="h-12 w-auto max-w-[3.5rem] object-contain"
                />
                <h2 className="font-display mt-4 text-2xl font-bold">
                  {client.name}
                </h2>
                <p className="mt-1 text-sm opacity-85">{client.category}</p>
                <p className="mt-4 text-sm leading-relaxed opacity-90">
                  {client.summary}
                </p>
                {client.relationshipNote ? (
                  <p className="mt-4 text-xs leading-relaxed opacity-75">
                    {client.relationshipNote}
                  </p>
                ) : null}
                <span
                  className="mt-6 inline-flex text-sm font-bold"
                  style={{ color: client.theme.accent }}
                >
                  Open case study →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      </div>
    </>
  );
}

function CardGlow({ color }: { color: string }) {
  return (
    <div
      className="portfolio-card__glow"
      style={{ background: color }}
      aria-hidden
    />
  );
}