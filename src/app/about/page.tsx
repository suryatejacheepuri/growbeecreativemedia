import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "How Growbee Creative Media works with hospitality and lifestyle brands—honest scope, no invented history.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
        About
      </p>
      <h1 className="font-display mt-3 text-4xl font-bold tracking-tight">
        Creative media with a food-first lens.
      </h1>
      <div className="mt-8 space-y-6 leading-relaxed text-stone-700">
        <p>
          {siteConfig.name} helps brands show up consistently on Instagram and
          adjacent channels—with photography, reels, design, and planning shaped
          for hospitality audiences.
        </p>
        <p>
          Our work spans military hotels, seafood dining, and regional lifestyle
          personalities. We publish only what we can stand behind: real
          collaborations, clear deliverables, and visuals you can recognize in
          the feed.
        </p>
        <p>
          We do not invent testimonials, campaign statistics, awards, team
          size, or company origin stories on this site. When you are ready to
          share approved quotes or metrics, we can add them together.
        </p>
        <p>
          Growbee is reachable by phone, WhatsApp, and email—see{" "}
          <Link href="/contact" className="font-semibold text-amber-800">
            Start a project
          </Link>{" "}
          for the fastest path to a conversation.
        </p>
      </div>
    </div>
  );
}