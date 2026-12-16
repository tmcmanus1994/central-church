"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { OPEN_HOLIDAY_EVENT, holidayNotice } from "@/content/holiday-notice";

const STORAGE_KEY = "central-holiday-notice";
const OPEN_DELAY_MS = 1200;

/** Today's date in Central time as YYYY-MM-DD. */
function centralToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
}

/**
 * The holiday schedule, as a one-time popup on the homepage, and on any
 * page when the header strip asks for it (OPEN_HOLIDAY_EVENT).
 *
 * Opens a moment after the page loads (so it never blocks the hero from
 * painting), once per visitor per `version` — closing it is remembered in
 * localStorage, wrapped so a private window or blocked storage just means
 * it shows again next visit. Past items drop off on their own, and after
 * `showUntil` nothing renders at all. Escape, the scrim, and both buttons
 * close it; focus moves in on open and back out on close.
 */
export function HolidayLightbox() {
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  // Reopen on request from the header strip, on any page.
  useEffect(() => {
    const reopen = () => {
      setToday(centralToday());
      setOpen(true);
    };
    window.addEventListener(OPEN_HOLIDAY_EVENT, reopen);
    return () => window.removeEventListener(OPEN_HOLIDAY_EVENT, reopen);
  }, []);

  // Open by itself only on the homepage, once per visitor.
  useEffect(() => {
    const t = centralToday();
    setToday(t);
    if (pathname !== "/" || t > holidayNotice.showUntil) return;
    let seen = false;
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) === holidayNotice.version;
    } catch {
      /* storage unavailable — show it */
    }
    if (seen) return;
    const timer = setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, [pathname]);

  function close() {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, holidayNotice.version);
    } catch {
      /* storage unavailable */
    }
  }

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus?.();
    };
  }, [open]);

  if (!open || !today) return null;
  const items = holidayNotice.items.filter((i) => i.date >= today);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-5">
      <div
        aria-hidden
        onClick={close}
        className="absolute inset-0 bg-[rgba(20,17,15,.55)] motion-safe:animate-[holiday-fade_.25s_ease-out]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-title"
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[22px] bg-white shadow-[0_30px_60px_-20px_rgba(20,17,15,.45)] sm:max-w-[520px] sm:rounded-[22px] motion-safe:animate-[holiday-rise_.35s_cubic-bezier(.2,.8,.2,1)]"
      >
        <div className="relative bg-[#163a2a] px-6 pt-7 pb-6 text-[#f5efe0] sm:px-8">
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close holiday schedule"
            className="absolute top-4 right-4 grid size-11 place-items-center rounded-full border border-white/25 text-[#f5efe0] hover:bg-white/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <p className="m-0 text-[11px] font-bold tracking-[.16em] uppercase text-[#e2ab37]">
            {holidayNotice.eyebrow}
          </p>
          <h2 id="holiday-title" className="m-0 mt-2 pr-12 font-display text-[28px] leading-[1.08] font-bold tracking-[-.03em] sm:text-[32px]">
            {holidayNotice.title}
          </h2>
          <p className="m-0 mt-3 text-[15.5px] leading-[1.55] text-[#d9d3c4]">{holidayNotice.intro}</p>
        </div>
        <div className="grid h-1.5 grid-cols-7" aria-hidden>
          {["#cf3e41", "#e2ab37", "#d2d3c3", "#2e979b", "#a52e64", "#65927d", "#2f6486"].map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </div>

        <div className="px-6 pt-5 pb-6 sm:px-8">
          <ul className="m-0 flex list-none flex-col p-0">
            {items.map((item) => (
              <li key={item.date + item.title} className="flex gap-4 border-b border-line py-3.5 last:border-0">
                <span className="w-[86px] shrink-0 pt-0.5 font-mono text-[13px] font-medium text-primary">{item.when}</span>
                <span className="flex flex-col gap-0.5">
                  <b className="text-[16px] leading-snug text-ink">{item.title}</b>
                  {item.detail ? <span className="text-[14.5px] leading-[1.5] text-body">{item.detail}</span> : null}
                </span>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-3 rounded-xl bg-surface px-4 py-3 text-[14.5px] leading-[1.5] text-body">
            {holidayNotice.footnote}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-[54px] w-full shrink-0 items-center justify-center rounded-full bg-primary px-6 text-base sm:flex-1 font-bold text-white hover:bg-primary-deep"
            >
              Got it
            </button>
            <Link
              href={holidayNotice.link.href}
              onClick={close}
              className="inline-flex min-h-[54px] w-full shrink-0 items-center justify-center rounded-full border-[1.5px] border-primary px-6 text-base sm:flex-1 font-bold text-primary no-underline hover:bg-teal-50"
            >
              {holidayNotice.link.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
