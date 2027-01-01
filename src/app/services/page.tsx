import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { MotionBox } from "@/components/motion/MotionBox";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Twelve creative media service areas from brand strategy through analytics—Growbee Creative Media.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
          Services
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight">
          Everything your social presence needs—twelve focused areas.
        </h1>
        <p className="mt-4 text-stone-600">
          Engage a single lane or combine modules into a retainer.{" "}
          <Link href="/contact" className="font-semibold text-amber-800">
            Tell us what you are building
          </Link>
          .
        </p>
      </header>

      <ul className="mt-12 space-y-8">
        {services.map((service, i) => (
          <MotionBox
            key={service.slug}
            as="li"
            delay={i * 0.02}
            id={service.slug}
            className="scroll-mt-28 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
          >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="font-display text-2xl font-semibold">
                  {service.title}
                </h2>
                <span className="text-xs font-semibold uppercase tracking-widest text-stone-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 text-lg text-stone-700">{service.short}</p>
              <p className="mt-4 leading-relaxed text-stone-600">
                {service.description}
              </p>
              <p className="mt-4 text-sm font-semibold text-stone-900">
                Typical deliverables
              </p>
              <ul className="mt-2 list-inside list-disc text-sm text-stone-600">
                {service.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
<<<<<<< HEAD
          </MotionBox>
=======
            </MotionBox>
          </li>
>>>>>>> 2baee74 (feat: elevate visual design to agency-grade experience)
        ))}
      </ul>
    </div>
  );
}