import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { InstagramPostEmbeds } from "@/components/visual/InstagramPostEmbeds";
import { InstagramProfileLinkCard } from "@/components/visual/InstagramProfileLinkCard";
import { FeedGridMock } from "@/components/visual/FeedGridMock";
import { notFound } from "next/navigation";
import { clients, getClient } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clients.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const client = getClient(slug);
  if (!client) {
    return buildMetadata({ title: "Portfolio", description: "", path: "/portfolio" });
  }
  return buildMetadata({
    title: client.name,
    description: client.summary,
    path: `/portfolio/${client.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const client = getClient(slug);
  if (!client) notFound();

  const { theme } = client;

  return (
    <article>
      <header
        className="grain relative overflow-hidden border-b border-black/30"
        style={{
          background: `radial-gradient(ellipse 70% 55% at 80% 0%, ${theme.accent}33, transparent 55%), ${theme.background}`,
          color: theme.foreground,
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Link
              href="/portfolio"
              className="text-sm font-bold uppercase tracking-widest opacity-80 hover:opacity-100"
              style={{ color: theme.accent }}
            >
              ← Portfolio
            </Link>
            <SectionEyebrow className="mt-8 !text-stone-300">
              Case study
            </SectionEyebrow>
            <h1 className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {client.name}
            </h1>
            <p className="mt-3 text-lg opacity-90">{client.category}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed opacity-90">
              {client.summary}
            </p>
            <a
              href={client.instagram}
              className="mt-8 inline-flex rounded-full px-5 py-2.5 text-sm font-bold text-stone-900"
              style={{ background: theme.accent }}
              rel="noopener noreferrer"
              target="_blank"
            >
              View on Instagram
            </a>
          </div>
          <div className="flex flex-col items-center gap-6 lg:items-end">
            <FeedGridMock
              instagramUrl={client.instagram}
              handle={client.instagramHandle}
              theme={client.theme}
              label="View on Instagram"
              className="w-full max-w-xs"
            />
            <BrandLogo
              {...client.logo}
              className="h-16 w-auto max-w-[8rem] object-contain lg:h-20"
              priority
            />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        {client.relationshipNote ? (
          <aside className="mb-12 rounded-2xl border border-amber-300/50 bg-amber-50 p-6 text-sm leading-relaxed text-stone-800">
            {client.relationshipNote}
          </aside>
        ) : null}

        <div className="grid gap-12 lg:grid-cols-2">
          <CaseStudyBlock
            title="Creative focus"
            items={client.focus}
            variant={slug}
          />
          <div
            className="rounded-3xl p-8 shadow-xl"
            style={{
              background:
                slug === "zeeshan-rajahmundry"
                  ? "linear-gradient(135deg,#0f1419,#1a2834)"
                  : slug === "fisherman-catch"
                    ? "linear-gradient(135deg,#061018,#0a2838)"
                    : slug === "andhra-military-hotel"
                      ? "linear-gradient(135deg,#1a100c,#2d1810)"
                      : "linear-gradient(135deg,#1c1a14,#2a261c)",
              color: theme.foreground,
            }}
          >
            <h2 className="font-display text-2xl font-semibold">Art direction</h2>
            <p className="mt-4 leading-relaxed opacity-90">
              {artDirectionCopy(slug)}
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3" aria-hidden>
              {[theme.accent, theme.foreground, theme.background].map((c) => (
                <div
                  key={c}
                  className="aspect-square rounded-xl border border-white/10 shadow-inner"
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
        </div>

        <section className="mt-16" aria-labelledby="instagram-feed-heading">
          <h2
            id="instagram-feed-heading"
            className="font-display text-2xl font-semibold text-stone-900"
          >
            On Instagram
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600">
            Live posts and metrics stay on each partner&apos;s public profile—we
            link out instead of inventing content or engagement numbers.
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
            <InstagramProfileLinkCard
              name={client.name}
              instagramUrl={client.instagram}
              handle={client.instagramHandle}
              accent={theme.accent}
            />
            <FeedGridMock
              instagramUrl={client.instagram}
              handle={client.instagramHandle}
              theme={client.theme}
              label="View on Instagram"
            />
          </div>
          <div className="mt-10">
            <InstagramPostEmbeds
              postUrls={client.instagramPostEmbeds ?? []}
              profileUrl={client.instagram}
              handleLabel={`@${client.instagramHandle}`}
            />
          </div>
        </section>

        <div className="mt-16 flex flex-wrap gap-4">
          <Link href="/contact" className="btn-primary shadow-none">
            Start a similar project
          </Link>
          <Link
            href="/portfolio"
            className="rounded-full border-2 border-stone-300 px-6 py-3 text-sm font-semibold text-stone-800 hover:border-stone-400"
          >
            More case studies
          </Link>
        </div>
      </section>
    </article>
  );
}

function CaseStudyBlock({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: string;
}) {
  const layouts: Record<string, string> = {
    "rayudu-gari-military-hotel":
      "rounded-3xl border-l-[6px] border-[#8b7355] bg-stone-50 p-8 pl-7",
    "zeeshan-rajahmundry": "rounded-3xl border border-stone-200 bg-white p-8 shadow-lg",
    "fisherman-catch":
      "relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-950/10 to-sky-100/80 p-8",
    "andhra-military-hotel":
      "rounded-3xl border-2 border-dashed border-orange-400/50 bg-orange-50/50 p-8",
  };

  return (
    <div className={layouts[variant] ?? "rounded-3xl bg-stone-50 p-8"}>
      <h2 className="font-display text-2xl font-semibold text-stone-900">
        {title}
      </h2>
      <ul className="mt-6 space-y-4 text-stone-800">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed">
            <span className="font-display text-lg font-bold text-amber-700">
              +
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function artDirectionCopy(slug: string): string {
  switch (slug) {
    case "rayudu-gari-military-hotel":
      return "Olive shadows, copper highlights, and tight crops on steel platters—visual language that feels grounded and generous.";
    case "zeeshan-rajahmundry":
      return "Cool plates on deep backdrops, crisp edges, and negative space so food heroes and local texture read clearly on the grid.";
    case "fisherman-catch":
      return "Deep navy bases, teal glints, and specular highlights on ice and shellfish—freshness without stock-photo gloss.";
    case "andhra-military-hotel":
      return "Ember accents on charcoal, hand-torn paper textures in layouts, and heat-forward color without clichéd motifs.";
    default:
      return "Custom palette and type rhythm aligned to the brand's Instagram presence.";
  }
}