import Image from "next/image";
import Link from "next/link";
import { clients, services, siteConfig } from "@/config/site";
import { MotionBox } from "@/components/motion/MotionBox";

const featuredClients = clients.filter((c) => c.featured);

const processSteps = [
  {
    title: "Discover",
    body: "We learn your menu rhythm, audience, and channels—no fabricated backstory, just what matters for the feed.",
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

export function HomeSections() {
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-stone-200">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-stone-300/40 blur-3xl" />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <MotionBox>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
              Creative media studio
            </p>
            <h1 className="font-display mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Social storytelling for hospitality brands that live on Instagram.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-[#faf8f4] shadow-md transition hover:bg-stone-800"
              >
                Start a project
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-400"
              >
                View portfolio
              </Link>
            </div>
          </MotionBox>
          <MotionBox delay={0.1} className="relative">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5">
              <div className="flex items-center gap-4">
                <Image
                  src="/logos/growbee.svg"
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14"
                  priority
                />
                <div>
                  <p className="font-display text-lg font-semibold">
                    {siteConfig.name}
                  </p>
                  <p className="text-sm text-stone-500">{siteConfig.tagline}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-stone-700">
                <li className="flex gap-2">
                  <span className="text-amber-600" aria-hidden>
                    ●
                  </span>
                  Content, reels, and grids for food-first brands
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-600" aria-hidden>
                    ●
                  </span>
                  Andhra military hotels & coastal seafood specialists
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-600" aria-hidden>
                    ●
                  </span>
                  Based in India · working where your audience scrolls
                </li>
              </ul>
              <a
                href={siteConfig.contacts.instagram}
                className="mt-6 inline-flex text-sm font-semibold text-amber-700 hover:text-amber-900"
                rel="noopener noreferrer"
                target="_blank"
              >
                Follow on Instagram →
              </a>
            </div>
          </MotionBox>
        </div>
      </section>

      <section
        className="border-b border-stone-200 bg-white py-12"
        aria-labelledby="clients-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="clients-heading" className="sr-only">
            Selected clients
          </h2>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">
            Trusted by growing hospitality brands
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {featuredClients.map((client) => (
              <li key={client.slug}>
                <Link
                  href={`/portfolio/${client.slug}`}
                  className="group flex flex-col items-center gap-2 rounded-xl p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700"
                >
                  <Image
                    src={client.logo}
                    alt=""
                    width={72}
                    height={72}
                    className="h-16 w-16 object-contain opacity-80 transition group-hover:opacity-100"
                  />
                  <span className="max-w-[9rem] text-center text-xs font-medium text-stone-600 group-hover:text-stone-900">
                    {client.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
            What we do
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Twelve ways we help your brand show up with intent.
          </h2>
          <p className="mt-4 text-stone-600">
            From strategy through reels and reporting—one team for the full
            social creative stack.{" "}
            <Link href="/services" className="font-semibold text-amber-800">
              See all services
            </Link>
            .
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <MotionBox key={service.slug} delay={i * 0.03}>
              <li className="h-full rounded-2xl border border-stone-200 bg-card p-5 shadow-sm transition hover:border-amber-200 hover:shadow-md">
                <h3 className="font-display text-lg font-semibold">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {service.short}
                </p>
              </li>
            </MotionBox>
          ))}
        </ul>
      </section>

      <section className="border-y border-stone-200 bg-stone-900 py-16 text-[#faf8f4] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
                Selected work
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
                Portfolio case studies
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-sm font-semibold text-amber-300 hover:text-white"
            >
              Full portfolio →
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredClients.map((client) => (
              <li key={client.slug}>
                <Link
                  href={`/portfolio/${client.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-stone-700 bg-stone-800/50 transition hover:border-amber-500/50"
                  style={{
                    background: `linear-gradient(145deg, ${client.theme.background}, #0c0a09)`,
                  }}
                >
                  <div className="p-6">
                    <Image
                      src={client.logo}
                      alt=""
                      width={64}
                      height={64}
                      className="h-14 w-14 object-contain"
                    />
                    <h3
                      className="font-display mt-4 text-xl font-semibold"
                      style={{ color: client.theme.foreground }}
                    >
                      {client.name}
                    </h3>
                    <p
                      className="mt-1 text-sm opacity-80"
                      style={{ color: client.theme.foreground }}
                    >
                      {client.category}
                    </p>
                    <p
                      className="mt-4 text-sm leading-relaxed opacity-90"
                      style={{ color: client.theme.foreground }}
                    >
                      {client.summary}
                    </p>
                    <span
                      className="mt-6 inline-flex text-sm font-semibold"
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

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
              About Growbee
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight">
              A creative partner—not a generic template shop.
            </h2>
            <p className="mt-4 leading-relaxed text-stone-600">
              We focus on brands where the visual cue is the menu: military
              hotels, seafood rooms, and city personalities that rely on
              Instagram to fill tables. We do not publish team counts, founding
              dates, or client quotes unless you provide them.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex font-semibold text-amber-800"
            >
              More about our approach →
            </Link>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
              Process
            </p>
            <ol className="mt-4 space-y-6">
              {processSteps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="font-display text-2xl font-bold text-amber-600/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200 bg-amber-50/80">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              Ready when your kitchen is.
            </h2>
            <p className="mt-2 max-w-md text-stone-700">
              Tell us about your brand and timeline. We respond via email or
              WhatsApp—no automated “success” messages without a real send.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white"
            >
              Start a project
            </Link>
            <a
              href={siteConfig.contacts.whatsapp}
              className="rounded-full border border-stone-400 bg-white px-6 py-3 text-sm font-semibold text-stone-900"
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