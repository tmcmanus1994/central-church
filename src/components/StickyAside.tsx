"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/** Gap between sidebar cards (gap-5). A card this far below the contact card is untouched. */
const RESTING_GAP = 20;
/** Pixels of upward travel over which a card fades from full to nothing. */
const FADE_DISTANCE = 140;

/**
 * The ministry sidebar. On desktop its contact card (`data-sticky-contact`)
 * sticks under the header; the cards below it (`data-fade-under`) keep
 * scrolling, so each one fades out as it rises into the contact card instead
 * of sliding visibly behind it. Opacity is worked out from where each card
 * sits relative to the contact card's bottom edge, so at rest (page top) it
 * stays at full strength. On mobile the card doesn't stick and nothing fades.
 */
export function StickyAside({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const aside = ref.current;
    if (!aside) return;
    const contact = aside.querySelector<HTMLElement>("[data-sticky-contact]");
    const cards = Array.from(aside.querySelectorAll<HTMLElement>("[data-fade-under]"));
    if (!contact || cards.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const sticking = getComputedStyle(contact).position === "sticky";
      const edge = contact.getBoundingClientRect().bottom;
      for (const card of cards) {
        let opacity = 1;
        if (sticking) {
          // distance the card has travelled up past its resting spot
          const travelled = RESTING_GAP - (card.getBoundingClientRect().top - edge);
          opacity = Math.min(1, Math.max(0, 1 - travelled / FADE_DISTANCE));
        }
        card.style.opacity = opacity === 1 ? "" : opacity.toFixed(3);
        card.style.pointerEvents = opacity < 0.05 ? "none" : "";
        card.style.visibility = opacity === 0 ? "hidden" : "";
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <aside ref={ref} className={className}>
      {children}
    </aside>
  );
}
