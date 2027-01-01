import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServicesJumpNav } from "@/components/services/ServicesJumpNav";
import { services } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { MotionBox } from "@/components/motion/MotionBox";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Twelve digital marketing and creative service areas from brand strategy through analytics—for brands across industries.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your social presence needs—twelve focused areas."
        description="Engage a single lane or combine modules into a retainer."
      >
        <Link href="/contact" className="btn-primary inline-flex shadow-none">
          Tell us what you are building
        </Link>
      </PageHero>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[220px_1fr]">
        <ServicesJumpNav />
        <ul className="space-y-8">
          {services.map((service, i) => (
            <MotionBox
              key={service.slug}
              as="li"
              delay={i * 0.02}
              id={service.slug}
              className="scroll-mt-28 rounded-3xl border border-stone-200 bg-gradient-to-br from-white to-[#faf8f4] p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="font-display text-2xl font-bold text-stone-900">
                  {service.title}
                </h2>
                <span className="font-display text-2xl font-bold text-amber-500/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 text-lg text-stone-800">{service.short}</p>
              <p className="mt-4 leading-relaxed text-stone-700">
                {service.description}
              </p>
              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-stone-900">
                Typical deliverables
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex gap-2 text-sm text-stone-700 before:font-bold before:text-amber-600 before:content-['+']"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </MotionBox>
          ))}
        </ul>
      </div>
    </>
  );
}