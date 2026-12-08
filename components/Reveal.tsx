"use client";

import { useEffect } from "react";

// Sitewide scroll reveal: fades and lifts sections, cards and list items
// into view as they enter the viewport. Progressive enhancement — without
// JavaScript nothing is hidden, and under reduced motion nothing moves.
const SELECTORS =
  "main .section, main .card, main .logo-card, main .pub-list li, main .news-list li, main .quote, .stats-strip, .cta-band";

export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS));
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("in-view");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
