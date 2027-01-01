"use client";

import Link from "next/link";
import { services } from "@/config/site";

export function ServicesJumpNav() {
  return (
    <nav
      className="sticky top-20 hidden max-h-[calc(100vh-6rem)] overflow-y-auto lg:block"
      aria-label="Jump to service"
    >
      <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
        Jump to
      </p>
      <ul className="mt-4 space-y-1 border-l border-stone-200 pl-4">
        {services.map((s, i) => (
          <li key={s.slug}>
            <Link
              href={`#${s.slug}`}
              className="block py-1.5 text-sm text-stone-600 transition hover:text-amber-900"
            >
              <span className="text-stone-400">{String(i + 1).padStart(2, "0")}</span>{" "}
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}