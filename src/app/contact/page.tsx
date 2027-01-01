import type { Metadata } from "next";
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
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
          Contact
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight">
          Start a project
        </h1>
        <p className="mt-4 leading-relaxed text-stone-600">
          Share a short brief and we will respond by email. The form uses a real
          server endpoint—if email delivery is not configured yet, you will see
          an error (not a fake success) and can reach us directly below.
        </p>
        <ul className="mt-8 space-y-3 text-sm text-stone-800">
          <li>
            <span className="font-semibold">Phone / WhatsApp:</span>{" "}
            <a
              href={siteConfig.contacts.whatsapp}
              className="text-amber-800 hover:underline"
            >
              {siteConfig.contacts.phoneDisplay}
            </a>
          </li>
          <li>
            <span className="font-semibold">Email:</span>{" "}
            <a
              href={`mailto:${siteConfig.contacts.email}`}
              className="text-amber-800 hover:underline"
            >
              {siteConfig.contacts.email}
            </a>
          </li>
          <li>
            <span className="font-semibold">Instagram:</span>{" "}
            <a
              href={siteConfig.contacts.instagram}
              className="text-amber-800 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              @growbee_creativemedia
            </a>
          </li>
        </ul>
      </div>
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <ProjectForm />
      </div>
    </div>
  );
}