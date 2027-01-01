import { BrandLogo } from "@/components/BrandLogo";
import { clients, siteConfig } from "@/config/site";
import { FeedGridMock } from "@/components/visual/FeedGridMock";

const showcase = clients.filter((c) => c.featured).slice(0, 3);

function cellsFor(client: (typeof clients)[number]): string[] {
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

export function HeroStage() {
  return (
    <div className="hero-stage" aria-hidden>
      {showcase.map((client, i) => (
        <div
          key={client.slug}
          className="hero-stage__phone"
          style={{ ["--i" as string]: i }}
        >
          <FeedGridMock
            cells={cellsFor(client)}
            instagramUrl={client.instagram}
            label={client.name}
            className="hero-stage__feed"
          />
          <div className="hero-stage__logo">
            <BrandLogo
              {...client.logo}
              className="h-8 w-auto max-w-[2.5rem] object-contain drop-shadow-lg"
            />
          </div>
        </div>
      ))}
      <div className="hero-stage__badge">
        <BrandLogo
          {...siteConfig.brandLogo}
          className="h-12 w-auto max-w-[3rem] object-contain"
          priority
        />
      </div>
    </div>
  );
}