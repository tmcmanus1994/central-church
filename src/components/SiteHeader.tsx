"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { OPEN_HOLIDAY_EVENT, holidayNotice } from "@/content/holiday-notice";
import { site, fullAddress } from "@/lib/site";

/**
 * Thin strip under the service-times bar that reopens the holiday
 * schedule popup. Rendered from the server so the header doesn't jump on
 * load; it removes itself after `holidayNotice.showUntil`. While it's on
 * the page, `--holiday-strip-h` (globals.css) pushes the shop's and the
 * ministry pages' sticky offsets down by its height.
 */
function HolidayStrip() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
    if (today > holidayNotice.showUntil) setVisible(false);
  }, []);
  if (!visible) return null;
  return (
    <div data-holiday-strip className="h-[30px] bg-[#163a2a] text-[12.5px] text-[#f5efe0] lg:text-[13px]">
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_HOLIDAY_EVENT))}
        aria-haspopup="dialog"
        className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-center gap-2 px-5 hover:bg-white/5 lg:px-14"
      >
        <span aria-hidden className="size-1.5 rounded-full bg-[#e2ab37]" />
        <span>{holidayNotice.strip.text}</span>
        <span className="font-bold text-[#e2ab37] underline decoration-[#e2ab37]/50 underline-offset-2">
          {holidayNotice.strip.action}
        </span>
      </button>
    </div>
  );
}

const navItems = [
  { label: "This Week", href: "/events" },
  { label: "About", href: "/about" },
  // Who to talk to is one of the most-asked things on a church site, so it
  // gets its own item rather than sitting a click deep under About.
  { label: "Leadership", href: "/about/leadership" },
  { label: "Ministries", href: "/ministries" },
  { label: "Media", href: "/media" },
  { label: "Shop", href: "/shop" },
];

const sheetItems: { label: string; href: string; external?: boolean }[] = [
  // Hub isn't repeated here — it's one of the three tabs on MobileTabBar,
  // the sticky bottom bar already on every mobile screen.
  { label: "Plan a Visit", href: "/plan-a-visit" },
  ...navItems,
  { label: "Bulletin", href: "/bulletin" },
  { label: "Iglesia · En Español", href: "/iglesia" },
  { label: "Directory", href: site.memberDirectoryUrl, external: true },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center no-underline" aria-label={`${site.name} — home`}>
      <Image
        src="/brand/logo-color.webp"
        alt={site.name}
        width={720}
        height={186}
        priority
        className="h-9 w-auto lg:h-11"
      />
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  /**
   * The longest matching nav href wins, so /about/leadership highlights
   * Leadership rather than lighting up both it and About.
   */
  const activeHref = navItems
    .map((i) => i.href)
    .filter((h) => pathname === h || pathname.startsWith(`${h}/`))
    .sort((a, b) => b.length - a.length)[0];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      {/* Info bar — service times above the fold on every page */}
      <div className="bg-primary text-[12px] text-teal-pale lg:text-[13px]">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-5 lg:h-11 lg:px-14">
          <p className="m-0 truncate">
            <span className="hidden lg:inline">
              Sun 9:15 Classes · 10:15 Worship · 1:00 Español
              <span className="mx-3 opacity-50">|</span>
              Wed 6:30 Classes
            </span>
            <span className="lg:hidden">Sun 10:15 AM · Wed 6:30 PM</span>
          </p>
          <p className="m-0 shrink-0">
            <a
              href={site.mapsUrl}
              className="text-teal-pale no-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hidden lg:inline">{fullAddress}</span>
              <span className="lg:hidden">{site.address.street}</span>
            </a>
            <span className="mx-3 hidden opacity-50 lg:inline">|</span>
            <a
              href={site.phoneHref}
              className="hidden text-teal-pale no-underline lg:inline"
            >
              {site.phone}
            </a>
          </p>
        </div>
      </div>

      <HolidayStrip />

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 lg:h-[82px] lg:px-14">
        <Logo />
        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 text-[15.5px] font-semibold lg:flex xl:gap-8"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === activeHref ? "page" : undefined}
              className={`no-underline transition-colors hover:text-primary ${
                item.href === activeHref ? "text-primary" : "text-[#2A2622]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5 lg:gap-3">
          <a
            href={site.memberDirectoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Member Directory (opens the directory PDF)"
            title="Member Directory"
            className="hidden size-11 items-center justify-center rounded-full border border-line text-[#2A2622] no-underline hover:border-primary hover:text-primary lg:inline-flex lg:size-[46px]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="size-5 fill-none stroke-current"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </a>
          <Link
            href="/plan-a-visit"
            className="hidden h-[46px] items-center rounded-full border-[1.5px] border-primary px-[22px] text-[15px] font-bold text-primary no-underline hover:bg-teal-50 lg:inline-flex"
          >
            Plan a Visit
          </Link>
          <a
            href={site.giveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full bg-accent px-4 text-sm font-bold text-white no-underline hover:bg-accent-deep lg:h-[46px] lg:px-6 lg:text-[15px]"
          >
            Give
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 flex-col items-center justify-center gap-1 rounded-xl border border-line lg:hidden"
          >
            {open ? (
              <span className="font-display text-lg leading-none">✕</span>
            ) : (
              <>
                <span className="h-0.5 w-[18px] bg-ink" />
                <span className="h-0.5 w-[18px] bg-ink" />
                <span className="h-0.5 w-[18px] bg-ink" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-white px-5 pt-2 pb-5 lg:hidden"
        >
          <ul className="m-0 list-none p-0">
            {sheetItems.map((item) =>
              item.external ? (
                <li key={item.href} className="border-b border-line last:border-0">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 font-display text-lg tracking-[-.01em] text-ink no-underline"
                  >
                    {item.label}
                  </a>
                </li>
              ) : (
                <li key={item.href} className="border-b border-line last:border-0">
                  <Link
                    href={item.href}
                    className="block py-4 font-display text-lg tracking-[-.01em] text-ink no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mt-4 flex flex-col gap-2 text-[14.5px] text-muted">
            <span>Sun 9:15 Classes · 10:15 Worship · 1:00 Español</span>
            <span>Wed 6:30 Classes</span>
            <a href={site.phoneHref} className="font-bold text-primary no-underline">
              {site.phone}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
