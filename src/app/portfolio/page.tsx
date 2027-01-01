import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { clients } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Growbee Creative Media portfolio—hospitality and lifestyle brands on Instagram.",
  path: "/portfolio",
});

export default function PortfolioIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
          Portfolio
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight">
          Case studies with their own visual world.
        </h1>
        <p className="mt-4 text-stone-600">
          Each collaboration gets art direction that matches the brand—not a
          one-size template.
        </p>
      </header>

      <ul className="mt-12 grid gap-8 sm:grid-cols-2">
        {clients.map((client) => (
          <li key={client.slug}>
            <Link
              href={`/portfolio/${client.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <div
                className="flex flex-1 flex-col p-8"
                style={{
                  background: `linear-gradient(160deg, ${client.theme.background} 0%, ${client.theme.background}ee 100%)`,
                  color: client.theme.foreground,
                }}
              >
                <Image
                  src={client.logo}
                  alt=""
                  width={80}
                  height={80}
                  className="h-16 w-16 object-contain"
                />
                <h2 className="font-display mt-6 text-2xl font-semibold">
                  {client.name}
                </h2>
                <p className="mt-1 text-sm opacity-80">{client.category}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed opacity-90">
                  {client.summary}
                </p>
                {client.relationshipNote ? (
                  <p className="mt-4 text-xs leading-relaxed opacity-75">
                    {client.relationshipNote}
                  </p>
                ) : null}
                <span
                  className="mt-6 text-sm font-semibold"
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
  );
}