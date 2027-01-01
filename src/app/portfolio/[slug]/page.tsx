import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
        className="border-b border-black/20"
        style={{
          background: theme.background,
          color: theme.foreground,
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Link
              href="/portfolio"
              className="text-sm font-semibold opacity-80 hover:opacity-100"
              style={{ color: theme.accent }}
            >
              ← Portfolio
            </Link>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] opacity-70">
              Case study
            </p>
            <h1
              className="font-display mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{ fontFamily: theme.fontDisplay }}
            >
              {client.name}
            </h1>
            <p className="mt-3 text-lg opacity-85">{client.category}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed opacity-90">
              {client.summary}
            </p>
            <a
              href={client.instagram}
              className="mt-8 inline-flex text-sm font-semibold"
              style={{ color: theme.accent }}
              rel="noopener noreferrer"
              target="_blank"
            >
              View on Instagram →
            </a>
          </div>
          <Image
            src={client.logo}
            alt=""
            width={160}
            height={160}
            className="h-32 w-32 object-contain lg:h-40 lg:w-40"
            priority
          />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        {client.relationshipNote ? (
          <aside className="mb-12 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-stone-700">
            {client.relationshipNote}
          </aside>
        ) : null}

        <div
          className="grid gap-12 lg:grid-cols-2"
          style={
            slug === "rayudu-gari-military-hotel"
              ? undefined
              : undefined
          }
        >
          <CaseStudyBlock
            title="Creative focus"
            items={client.focus}
            variant={slug}
          />
          <div
            className="rounded-2xl p-8"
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
            <h2 className="font-display text-xl font-semibold">Art direction</h2>
            <p className="mt-4 text-sm leading-relaxed opacity-90">
              {artDirectionCopy(slug)}
            </p>
            <div
              className="mt-8 grid grid-cols-3 gap-3"
              aria-hidden
            >
              {[theme.accent, theme.foreground, theme.background].map((c) => (
                <div
                  key={c}
                  className="aspect-square rounded-lg border border-white/10"
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-full px-6 py-3 text-sm font-semibold text-stone-900"
            style={{ background: theme.accent }}
          >
            Start a similar project
          </Link>
          <Link
            href="/portfolio"
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-800"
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
    "rayudu-gari-military-hotel": "border-l-4 border-[#8b7355] pl-6",
    "zeeshan-rajahmundry": "border border-stone-200 bg-stone-50 p-8",
    "fisherman-catch": "relative overflow-hidden rounded-2xl bg-cyan-950/5 p-8",
    "andhra-military-hotel": "rounded-2xl border-2 border-dashed border-orange-300/60 p-8",
  };

  return (
    <div className={layouts[variant] ?? "p-4"}>
      <h2 className="font-display text-2xl font-semibold text-stone-900">
        {title}
      </h2>
      <ul className="mt-6 space-y-4 text-stone-700">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed">
            <span className="font-display text-lg text-amber-600">+</span>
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
      return "Cool urban contrast, crisp edges, and negative space so portraits and city frames breathe on the grid.";
    case "fisherman-catch":
      return "Deep navy bases, teal glints, and specular highlights on ice and shellfish—freshness without stock-photo gloss.";
    case "andhra-military-hotel":
      return "Ember accents on charcoal, hand-torn paper textures in layouts, and heat-forward color without clichéd motifs.";
    default:
      return "Custom palette and type rhythm aligned to the brand's Instagram presence.";
  }
}