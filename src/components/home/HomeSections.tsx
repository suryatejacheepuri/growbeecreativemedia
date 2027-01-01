import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ClientInstagramStrip } from "@/components/ClientInstagramStrip";
import { ClientMarquee } from "@/components/visual/ClientMarquee";
import { FeedGridMock } from "@/components/visual/FeedGridMock";
import { HeroStage } from "@/components/visual/HeroStage";
import { clients, services, siteConfig } from "@/config/site";
import { MotionBox } from "@/components/motion/MotionBox";

const featuredClients = clients.filter((c) => c.featured);

const processSteps = [
  {
    title: "Discover",
    body: "We learn your brand rhythm, audience, and channels—no fabricated backstory, just what matters for the feed.",
  },
  {
    title: "Design the system",
    body: "Visual rules, shot lists, and templates so production days stay efficient.",
  },
  {
    title: "Produce & publish",
    body: "Photography, reels, and posts go live on a calendar you can see ahead of time.",
  },
  {
    title: "Refine",
    body: "We review what resonated and adjust the next cycle—insights, not invented awards.",
  },
];

function gridCells(client: (typeof clients)[number]) {
  const { theme } = client;
  return [
    theme.accent,
    theme.background,
    theme.foreground,
    theme.accent,
    theme.background,
    theme.foreground,
    theme.accent,
    theme.background,
    theme.foreground,
  ];
}

export function HomeSections() {
  return (
    <>
      <section className="hero-dark grain relative min-h-[88vh] overflow-hidden border-b border-stone-800">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-2 lg:items-center lg:gap-8 lg:pt-20">
          <MotionBox>
            <SectionEyebrow className="text-amber-400/90">
              Creative media studio
            </SectionEyebrow>
            <h1 className="font-display text-balance mt-6 text-4xl font-extrabold leading-[1.02] tracking-tight text-[#faf8f4] sm:text-5xl lg:text-[3.35rem]">
              Digital marketing and creative storytelling for brands that{" "}
              <span className="text-amber-400">live on social.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-300">
              {siteConfig.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Start a project
              </Link>
              <Link href="/portfolio" className="btn-ghost">
                View portfolio
              </Link>
            </div>
            <p className="mt-8 text-sm text-stone-400">
              Hospitality, lifestyle, retail, services & more — portfolio includes{" "}
              <a
                href={siteConfig.contacts.instagram}
                className="font-semibold text-amber-300 hover:text-amber-200"
                rel="noopener noreferrer"
                target="_blank"
              >
                @growbee_creativemedia
              </a>
            </p>
          </MotionBox>
          <MotionBox delay={0.08} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <HeroStage />
          </MotionBox>
        </div>
      </section>

      <ClientMarquee />

      <section
        className="border-b border-stone-200 bg-white py-14"
        aria-labelledby="clients-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="clients-heading" className="sr-only">
            Selected clients
          </h2>
          <SectionEyebrow className="text-center text-stone-600">
            Partners
          </SectionEyebrow>
          <ul className="mt-10 flex flex-wrap items-end justify-center gap-10 sm:gap-14">
            {featuredClients.map((client) => (
              <li key={client.slug}>
                <Link
                  href={`/portfolio/${client.slug}`}
                  className="group flex flex-col items-center gap-3 rounded-2xl p-3 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700"
                >
                  <div className="rounded-2xl border border-stone-200 bg-[#faf8f4] p-4 shadow-sm transition group-hover:border-amber-300 group-hover:shadow-md">
                    <BrandLogo
                      {...client.logo}
                      className="h-14 w-auto max-w-[5rem] object-contain"
                    />
                  </div>
                  <span className="max-w-[10rem] text-center text-xs font-semibold text-stone-700 group-hover:text-stone-900">
                    {client.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <SectionEyebrow>What we do</SectionEyebrow>
          <h2 className="font-display text-balance mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Twelve ways we help your brand show up with intent.
          </h2>
          <p className="mt-5 text-lg text-stone-700">
            From strategy through reels and reporting—one team for the full
            social creative stack.{" "}
            <Link
              href="/services"
              className="font-semibold text-amber-900 underline decoration-amber-400/60 underline-offset-4"
            >
              See all services
            </Link>
            .
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <MotionBox key={service.slug} as="li" delay={i * 0.02} className="h-full">
              <article className="service-card">
                <p className="text-xs font-bold text-amber-800">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-stone-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  {service.short}
                </p>
              </article>
            </MotionBox>
          ))}
        </ul>
      </section>

      <section className="relative overflow-hidden bg-stone-950 py-20 text-[#faf8f4] sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.12),transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow className="text-amber-300">
                Selected work
              </SectionEyebrow>
              <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
                Portfolio case studies
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="font-semibold text-amber-200 hover:text-white"
            >
              Full portfolio →
            </Link>
          </div>
          <ul className="mt-12 grid gap-8 lg:grid-cols-3">
            {featuredClients.map((client) => (
              <li key={client.slug}>
                <Link
                  href={`/portfolio/${client.slug}`}
                  className="portfolio-card group block h-full"
                  style={{
                    background: `linear-gradient(165deg, ${client.theme.background}, #0c0a09)`,
                  }}
                >
                  <div
                    className="portfolio-card__glow"
                    style={{ background: client.theme.accent }}
                  />
                  <div className="relative p-5 pb-6">
                    <FeedGridMock
                      cells={gridCells(client)}
                      instagramUrl={client.instagram}
                      showCta={false}
                      className="mb-5 scale-[0.98] transition group-hover:scale-100"
                    />
                    <BrandLogo
                      {...client.logo}
                      className="h-10 w-auto max-w-[3rem] object-contain"
                    />
                    <h3
                      className="font-display mt-3 text-xl font-semibold"
                      style={{ color: client.theme.foreground }}
                    >
                      {client.name}
                    </h3>
                    <p
                      className="mt-1 text-sm text-stone-300"
                      style={{ color: client.theme.foreground, opacity: 0.85 }}
                    >
                      {client.category}
                    </p>
                    <span
                      className="mt-5 inline-flex text-sm font-bold"
                      style={{ color: client.theme.accent }}
                    >
                      View case study →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionEyebrow>About Growbee</SectionEyebrow>
            <h2 className="font-display text-balance mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              A creative partner—not a generic template shop.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone-700">
              We partner with businesses across segments that need a consistent,
              scroll-stopping social presence—not a one-size template. Our case
              studies include military hotels, seafood dining, and city
              personalities; we do not publish team counts, founding dates, or
              client quotes unless you provide them.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex font-semibold text-amber-900 underline decoration-amber-400/60 underline-offset-4"
            >
              More about our approach →
            </Link>
          </div>
          <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-lg shadow-stone-900/5">
            <SectionEyebrow>Process</SectionEyebrow>
            <ol className="mt-6 space-y-8">
              {processSteps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="font-display text-3xl font-bold text-amber-800">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone-700">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ClientInstagramStrip />

      <section className="border-t border-stone-200 bg-gradient-to-br from-amber-100 via-[#faf8f4] to-stone-100">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:flex-row sm:items-center sm:px-6 sm:py-20">
          <div>
            <h2 className="font-display text-3xl font-bold text-stone-900 sm:text-4xl">
              Ready when you are.
            </h2>
            <p className="mt-3 max-w-md text-lg text-stone-700">
              Tell us about your brand and timeline. We respond via email or
              WhatsApp—no automated “success” messages without a real send.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary shadow-none">
              Start a project
            </Link>
            <a
              href={siteConfig.contacts.whatsapp}
              className="btn-ghost border-stone-400 bg-white text-stone-900 hover:bg-stone-50"
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}