import { BrandLogo } from "@/components/BrandLogo";
import { clients, siteConfig } from "@/config/site";
import { FeedGridMock } from "@/components/visual/FeedGridMock";

const showcase = clients.filter((c) => c.featured).slice(0, 3);
const { studioFeedPreview } = siteConfig;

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
            instagramUrl={client.instagram}
            handle={client.instagramHandle}
            theme={client.theme}
            label="View on Instagram"
            className="hero-stage__feed"
            showCta={false}
            linkCells={false}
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
        <FeedGridMock
          instagramUrl={studioFeedPreview.instagram}
          handle={studioFeedPreview.instagramHandle}
          theme={studioFeedPreview.theme}
          label="View on Instagram"
          className="hero-stage__studio-feed"
          showCta={false}
          linkCells={false}
        />
        <BrandLogo
          {...siteConfig.brandLogo}
          className="hero-stage__badge-logo h-10 w-auto max-w-[2.5rem] object-contain"
        />
      </div>
    </div>
  );
}