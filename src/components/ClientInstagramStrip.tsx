import { BrandLogo } from "@/components/BrandLogo";
import { clients, siteConfig } from "@/config/site";

const studioCard = {
  key: "growbee",
  name: siteConfig.studioFeedPreview.name,
  instagram: siteConfig.studioFeedPreview.instagram,
  instagramHandle: siteConfig.studioFeedPreview.instagramHandle,
  logo: siteConfig.brandLogo,
};

const stripClients = [studioCard, ...clients];

export function ClientInstagramStrip() {
  return (
    <section className="border-y border-stone-200 bg-white py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center font-display text-2xl font-bold text-stone-900">
          Live work lives on Instagram
        </p>
        <p className="mx-auto mt-2 max-w-lg text-center text-sm text-stone-600">
          We link to each partner&apos;s public profile—no invented metrics, only
          what they publish.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {stripClients.map((client) => (
            <li key={"slug" in client ? client.slug : client.key}>
              <a
                href={client.instagram}
                className="group flex h-full flex-col items-center rounded-2xl border border-stone-200 bg-[#faf8f4] p-5 text-center transition hover:border-amber-400 hover:shadow-lg"
                rel="noopener noreferrer"
                target="_blank"
                aria-label={`Open @${client.instagramHandle} on Instagram`}
              >
                <BrandLogo
                  {...client.logo}
                  className="h-12 w-auto max-w-[4rem] object-contain"
                />
                <span className="font-display mt-3 text-sm font-semibold text-stone-900">
                  {client.name}
                </span>
                <span className="mt-1 font-mono text-xs text-stone-500">
                  @{client.instagramHandle}
                </span>
                <span className="mt-2 text-xs font-bold uppercase tracking-wider text-amber-800 group-hover:text-amber-900">
                  View on Instagram →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}