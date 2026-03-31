"use client";

import Image from "next/image";
import Link from "next/link";
import { siteBarClass } from "./siteTheme";

const navClass =
  "text-xs font-bold uppercase tracking-wider text-black transition hover:text-black/80 md:text-sm";

export function SiteHeader() {
  return (
    <header className={`${siteBarClass} px-6 py-4`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
        <Link href="/" className="relative h-10 w-32 shrink-0">
          <Image
            src="/gallery/porch%20logo.png"
            alt="The Porch"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>
        <nav
          className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 md:gap-x-8"
          aria-label="Main"
        >
          <Link href="/" className={navClass}>
            Home
          </Link>
          <Link href="/gallery" className={navClass}>
            Gallery
          </Link>
          <Link href="/faq" className={navClass}>
            FAQ
          </Link>
          <Link
            href="/tickets"
            className="rounded bg-black px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-black/90 md:text-sm"
          >
            Buy Tickets
          </Link>
        </nav>
      </div>
    </header>
  );
}
