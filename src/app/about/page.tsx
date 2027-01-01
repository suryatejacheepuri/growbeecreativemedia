import type { Metadata } from "next";
import Link from "next/link";
import { ClientInstagramStrip } from "@/components/ClientInstagramStrip";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "How Growbee Creative Media partners with brands across industries on digital marketing and creative—honest scope, no invented history.",
  path: "/about",
});

const principles = [
  {
    title: "Visual-first",
    body: "We plan creative around what your audience sees first—offers, products, spaces, and the moments that move them to act.",
  },
  {
    title: "Honest scope",
    body: "No invented testimonials, awards, or performance numbers on this site.",
  },
  {
    title: "Feed-native",
    body: "Reels, grids, and stories designed for how people actually scroll in India.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Creative media for brands across industries."
        description={`${siteConfig.name} helps businesses show up consistently on social—with strategy, photography, reels, design, and publishing shaped for how people actually scroll.`}
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 text-lg leading-relaxed text-stone-700">
            <p>
              We work with brands in hospitality, retail, services, lifestyle,
              and other segments. Published portfolio pieces include military
              hotels, seafood dining, and regional personalities—we share only
              what we can stand behind: real collaborations, clear deliverables,
              and visuals you can recognize in the feed.
            </p>
            <p>
              When you are ready to share approved quotes or metrics, we can add
              them together—we do not invent them.
            </p>
            <Link href="/contact" className="btn-primary inline-flex shadow-none">
              Start a project
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-1">
            {principles.map((p) => (
              <li
                key={p.title}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <h2 className="font-display text-lg font-semibold text-stone-900">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  {p.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ClientInstagramStrip />
    </>
  );
}