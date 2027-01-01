import type { ReactNode } from "react";
import { SectionEyebrow } from "@/components/SectionEyebrow";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="hero-dark grain relative overflow-hidden border-b border-stone-800">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,191,36,0.15),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionEyebrow className="text-amber-300/90">{eyebrow}</SectionEyebrow>
        <h1 className="font-display text-balance mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-[#faf8f4] sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-300">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}