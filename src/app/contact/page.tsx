import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProjectForm } from "@/components/contact/ProjectForm";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Start a project",
  description:
    "Contact Growbee Creative Media by form, WhatsApp, phone, or email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a project"
        description="Share a short brief and we will get back to you. If the form cannot send, use WhatsApp or email below—we never show a success message unless your note was actually delivered."
      />

      <div className="mx-auto grid min-w-0 max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <aside className="min-w-0 rounded-3xl bg-stone-950 p-8 text-stone-200 lg:p-10">
          <p className="font-display text-xl font-semibold text-[#faf8f4]">
            Direct lines
          </p>
          <ul className="mt-8 space-y-6">
            <li>
              <p className="text-xs font-bold uppercase tracking-widest text-stone-400">
                Phone / WhatsApp
              </p>
              <a
                href={siteConfig.contacts.whatsapp}
                className="mt-1 block break-words text-lg font-semibold text-amber-300 hover:text-amber-200"
              >
                {siteConfig.contacts.phoneDisplay}
              </a>
            </li>
            <li>
              <p className="text-xs font-bold uppercase tracking-widest text-stone-400">
                Email
              </p>
              <a
                href={`mailto:${siteConfig.contacts.email}`}
                className="mt-1 block break-all text-base font-semibold text-amber-300 hover:text-amber-200 sm:text-lg"
              >
                {siteConfig.contacts.email}
              </a>
            </li>
            <li>
              <p className="text-xs font-bold uppercase tracking-widest text-stone-400">
                Instagram
              </p>
              <a
                href={siteConfig.contacts.instagram}
                className="mt-1 block break-words text-lg font-semibold text-amber-300 hover:text-amber-200"
                rel="noopener noreferrer"
                target="_blank"
              >
                @growbee_creativemedia
              </a>
            </li>
          </ul>
          <p className="mt-10 text-sm leading-relaxed text-stone-400">
            Prefer not to wait?{" "}
            <Link
              href={siteConfig.contacts.whatsapp}
              className="font-semibold text-amber-300 underline underline-offset-4"
            >
              Message on WhatsApp
            </Link>
            .
          </p>
        </aside>
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5 sm:p-10">
          <ProjectForm />
        </div>
      </div>
    </>
  );
}