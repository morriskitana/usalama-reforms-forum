"use client";

import { useEffect, useRef, useState } from "react";

// Animated stat number: counts up from 0 to `value` once, when the
// strip scrolls into view (IntersectionObserver, 1.6s ease-out).
// Renders the final value on the server and with JavaScript off, so
// nothing is ever hidden; under reduced motion it never animates.
export default function StatCounter({ value, label }: { value: number; label: string }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          setDisplay(0);
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(value * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="stat" ref={ref}>
      <strong>{display}</strong>
      <span>{label}</span>
    </div>
  );
}
