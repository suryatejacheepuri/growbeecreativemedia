import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { navLinks, siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t-4 border-amber-500 bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo
              {...siteConfig.brandLogo}
              className="h-11 w-auto max-w-[3rem] object-contain"
            />
            <p className="font-display text-xl font-semibold text-[#faf8f4]">
              {siteConfig.shortName}
            </p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-400">
            {siteConfig.description}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-stone-300 hover:text-amber-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={`tel:${siteConfig.contacts.phone}`}
                className="hover:text-amber-400"
              >
                {siteConfig.contacts.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.contacts.email}`}
                className="hover:text-amber-400"
              >
                {siteConfig.contacts.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contacts.whatsapp}
                className="hover:text-amber-400"
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contacts.instagram}
                className="hover:text-amber-400"
                rel="noopener noreferrer"
                target="_blank"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-800 py-6 text-center text-xs text-stone-400">
        © {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}